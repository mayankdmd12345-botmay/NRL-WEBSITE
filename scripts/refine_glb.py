"""
Refine robot.glb:
1. Read all 1,821 STL files.
2. Center at origin, convert Z-up CAD coordinates to Y-up, scale to ~3.0 units.
3. Weld vertices (1.2mm grid) & drop degenerate triangles to make it fast (~5-12 MB).
4. Compute vertex normals and bake POSITION + NORMAL + INDICES into robot.glb.
"""

import os
import struct
import json
import glob
import numpy as np

STL_DIR = r"C:\Users\asusl\OneDrive\Documents\websitehaiji\NRL-WEBSITE\NRL-2026 Robot"
OUT_PATH = r"C:\Users\asusl\OneDrive\Documents\websitehaiji\NRL-WEBSITE\public\models\robot.glb"


def read_stl(path):
    with open(path, "rb") as f:
        f.read(80)
        n = struct.unpack("<I", f.read(4))[0]
        if n == 0:
            return None
        raw = f.read(n * 50)
    if len(raw) < n * 50:
        return None
    dt = np.dtype([
        ("n", "<f4", (3,)),
        ("v0", "<f4", (3,)),
        ("v1", "<f4", (3,)),
        ("v2", "<f4", (3,)),
        ("a", "<u2"),
    ])
    tris = np.frombuffer(raw, dtype=dt)
    return np.concatenate([tris["v0"], tris["v1"], tris["v2"]], axis=0)


def pack_glb(gltf_json, bin_data):
    jb = json.dumps(gltf_json, separators=(",", ":")).encode()
    while len(jb) % 4:
        jb += b" "
    while len(bin_data) % 4:
        bin_data += b"\x00"
    jc = struct.pack("<II", len(jb), 0x4E4F534A) + jb
    bc = struct.pack("<II", len(bin_data), 0x004E4942) + bin_data
    total = 12 + len(jc) + len(bc)
    return struct.pack("<III", 0x46546C67, 2, total) + jc + bc


def main():
    stl_files = sorted(glob.glob(os.path.join(STL_DIR, "*.stl")))
    print(f"Found {len(stl_files)} STL files")

    all_verts = []
    for i, p in enumerate(stl_files):
        v = read_stl(p)
        if v is not None and len(v):
            all_verts.append(v)

    raw_verts = np.concatenate(all_verts, axis=0).astype(np.float32)
    n_tris = len(raw_verts) // 3
    print(f"Raw triangles: {n_tris:,}")

    # Reshape to (n_tris, 3, 3) -> split into v0, v1, v2
    v_reshaped = raw_verts.reshape(n_tris, 3, 3)
    # Reorder flat as [all v0, all v1, all v2] -> actually read_stl stacked v0,v1,v2 per file!
    # Wait: read_stl concatenated [tris["v0"], tris["v1"], tris["v2"]], so per file it's NOT interleaved!
    # Let's fix: read_stl should interleave or we can stack per file properly.
    # Let's re-read properly as (N, 3, 3) triangles!
    all_tris = []
    for p in stl_files:
        with open(p, "rb") as f:
            f.read(80)
            n = struct.unpack("<I", f.read(4))[0]
            if n == 0:
                continue
            raw = f.read(n * 50)
        if len(raw) < n * 50:
            continue
        dt = np.dtype([
            ("n", "<f4", (3,)),
            ("v0", "<f4", (3,)),
            ("v1", "<f4", (3,)),
            ("v2", "<f4", (3,)),
            ("a", "<u2"),
        ])
        tris = np.frombuffer(raw, dtype=dt)
        tri_pts = np.stack([tris["v0"], tris["v1"], tris["v2"]], axis=1)  # (n, 3, 3)
        all_tris.append(tri_pts)

    tris_arr = np.concatenate(all_tris, axis=0).astype(np.float32)  # (T, 3, 3)
    print(f"Loaded {len(tris_arr):,} triangles")

    # Convert CAD Z-up to Three.js Y-up: (x, y, z) -> (x, z, -y)
    pts = tris_arr.reshape(-1, 3)
    pts_yup = np.stack([pts[:, 0], pts[:, 2], -pts[:, 1]], axis=1)

    # Center at origin and scale max dimension to 3.0 units
    mn = pts_yup.min(axis=0)
    mx = pts_yup.max(axis=0)
    center = (mn + mx) * 0.5
    max_dim = float((mx - mn).max()) or 1.0
    scale = 3.0 / max_dim
    pts_norm = (pts_yup - center) * scale

    # Place bottom of robot at y = 0
    y_min = float(pts_norm[:, 1].min())
    pts_norm[:, 1] -= y_min

    # Weld vertices on a 0.008 unit grid (~1.1mm in original scale) & drop degenerate triangles
    grid = 0.008
    quant = np.round(pts_norm / grid).astype(np.int32)
    _, unique_idx, inv = np.unique(quant, axis=0, return_index=True, return_inverse=True)
    unique_verts = pts_norm[unique_idx].astype(np.float32)
    tri_idx = inv.reshape(-1, 3).astype(np.uint32)

    # Keep only non-degenerate triangles (all 3 vertex indices distinct)
    valid = (tri_idx[:, 0] != tri_idx[:, 1]) & (tri_idx[:, 1] != tri_idx[:, 2]) & (tri_idx[:, 0] != tri_idx[:, 2])
    tri_idx = tri_idx[valid]
    print(f"Simplified: {len(unique_verts):,} vertices, {len(tri_idx):,} triangles")

    # Compute smooth vertex normals
    v0 = unique_verts[tri_idx[:, 0]]
    v1 = unique_verts[tri_idx[:, 1]]
    v2 = unique_verts[tri_idx[:, 2]]
    face_normals = np.cross(v1 - v0, v2 - v0)

    vert_normals = np.zeros_like(unique_verts, dtype=np.float32)
    np.add.at(vert_normals, tri_idx[:, 0], face_normals)
    np.add.at(vert_normals, tri_idx[:, 1], face_normals)
    np.add.at(vert_normals, tri_idx[:, 2], face_normals)

    norms = np.linalg.norm(vert_normals, axis=1, keepdims=True)
    norms[norms == 0] = 1.0
    vert_normals = (vert_normals / norms).astype(np.float32)

    # Pack GLB with POSITION + NORMAL + INDICES
    bin_buf = bytearray()
    bvs, accs = [], []

    def add_bv(data, target):
        off = len(bin_buf)
        bin_buf.extend(data)
        while len(bin_buf) % 4:
            bin_buf.append(0)
        bv = {"buffer": 0, "byteOffset": off, "byteLength": len(data), "target": target}
        idx = len(bvs)
        bvs.append(bv)
        return idx

    idx_bv = add_bv(tri_idx.flatten().tobytes(), 34963)
    accs.append({
        "bufferView": idx_bv,
        "byteOffset": 0,
        "componentType": 5125,
        "count": int(tri_idx.size),
        "type": "SCALAR",
    })

    pos_bv = add_bv(unique_verts.tobytes(), 34962)
    accs.append({
        "bufferView": pos_bv,
        "byteOffset": 0,
        "componentType": 5126,
        "count": int(len(unique_verts)),
        "type": "VEC3",
        "min": unique_verts.min(axis=0).tolist(),
        "max": unique_verts.max(axis=0).tolist(),
    })

    nrm_bv = add_bv(vert_normals.tobytes(), 34962)
    accs.append({
        "bufferView": nrm_bv,
        "byteOffset": 0,
        "componentType": 5126,
        "count": int(len(vert_normals)),
        "type": "VEC3",
    })

    gltf = {
        "asset": {"version": "2.0", "generator": "NRL-2026 Refined GLB"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0, "name": "NRL-2026-Robot"}],
        "meshes": [{
            "name": "NRL-2026-Robot",
            "primitives": [{
                "attributes": {"POSITION": 1, "NORMAL": 2},
                "indices": 0,
                "mode": 4,
            }],
        }],
        "accessors": accs,
        "bufferViews": bvs,
        "buffers": [{"byteLength": len(bin_buf)}],
    }

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    glb = pack_glb(gltf, bytes(bin_buf))
    with open(OUT_PATH, "wb") as f:
        f.write(glb)

    print(f"Done! {OUT_PATH} ({len(glb)/1024/1024:.2f} MB)")


if __name__ == "__main__":
    main()
