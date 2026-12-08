"""
Convert all STL files in the NRL-2026 Robot folder into a single GLB file.
Each STL becomes a separate mesh node in the GLTF scene.
Output: public/models/robot.glb
"""

import os
import struct
import glob
import numpy as np

# ---------------------------------------------------------------------------
# Minimal binary STL reader (no external dep other than numpy)
# ---------------------------------------------------------------------------
def read_stl_binary(path):
    with open(path, "rb") as f:
        f.read(80)  # header
        num_triangles = struct.unpack("<I", f.read(4))[0]
        if num_triangles == 0:
            return None, None
        data = f.read(num_triangles * 50)
        if len(data) < num_triangles * 50:
            return None, None
    dt = np.dtype([
        ("normal", "<f4", (3,)),
        ("v0",     "<f4", (3,)),
        ("v1",     "<f4", (3,)),
        ("v2",     "<f4", (3,)),
        ("attr",   "<u2"),
    ])
    try:
        tris = np.frombuffer(data, dtype=dt)
    except Exception:
        return None, None
    vertices = np.concatenate([tris["v0"], tris["v1"], tris["v2"]], axis=0).astype(np.float32)
    indices  = np.arange(len(vertices), dtype=np.uint32).reshape(-1, 3)
    return vertices, indices

# ---------------------------------------------------------------------------
# Minimal GLB / GLTF writer
# ---------------------------------------------------------------------------
import json
import struct as st

def pack_glb(gltf_json: dict, bin_data: bytes) -> bytes:
    json_bytes = json.dumps(gltf_json, separators=(",", ":")).encode("utf-8")
    # Pad JSON chunk to 4-byte boundary with spaces
    while len(json_bytes) % 4:
        json_bytes += b" "
    # Pad BIN chunk to 4-byte boundary with zeros
    while len(bin_data) % 4:
        bin_data += b"\x00"

    json_chunk = st.pack("<II", len(json_bytes), 0x4E4F534A) + json_bytes
    bin_chunk  = st.pack("<II", len(bin_data),   0x004E4942) + bin_data

    total_len = 12 + len(json_chunk) + len(bin_chunk)
    header = st.pack("<III", 0x46546C67, 2, total_len)
    return header + json_chunk + bin_chunk


def build_glb(mesh_list):
    """
    mesh_list: list of (name, vertices_np_float32, indices_np_uint32)
    """
    bin_buf   = bytearray()
    accessors = []
    buffer_views = []
    meshes    = []
    nodes     = []

    def add_buffer_view(data_bytes, target):
        offset = len(bin_buf)
        bin_buf.extend(data_bytes)
        # pad to 4 bytes
        while len(bin_buf) % 4:
            bin_buf.append(0)
        bv = {"buffer": 0, "byteOffset": offset, "byteLength": len(data_bytes), "target": target}
        idx = len(buffer_views)
        buffer_views.append(bv)
        return idx

    for name, verts, idxs in mesh_list:
        if verts is None or len(verts) == 0:
            continue

        # Indices
        idx_bytes = idxs.flatten().astype(np.uint32).tobytes()
        idx_bv = add_buffer_view(idx_bytes, 34963)  # ELEMENT_ARRAY_BUFFER
        idx_acc = {
            "bufferView": idx_bv,
            "byteOffset": 0,
            "componentType": 5125,  # UNSIGNED_INT
            "count": int(idxs.flatten().shape[0]),
            "type": "SCALAR",
        }
        idx_acc_i = len(accessors)
        accessors.append(idx_acc)

        # Positions
        pos_bytes = verts.astype(np.float32).tobytes()
        pos_bv = add_buffer_view(pos_bytes, 34962)  # ARRAY_BUFFER
        mn = verts.min(axis=0).tolist()
        mx = verts.max(axis=0).tolist()
        pos_acc = {
            "bufferView": pos_bv,
            "byteOffset": 0,
            "componentType": 5126,  # FLOAT
            "count": int(verts.shape[0]),
            "type": "VEC3",
            "min": mn,
            "max": mx,
        }
        pos_acc_i = len(accessors)
        accessors.append(pos_acc)

        mesh_idx = len(meshes)
        meshes.append({
            "name": name,
            "primitives": [{
                "attributes": {"POSITION": pos_acc_i},
                "indices": idx_acc_i,
                "mode": 4,  # TRIANGLES
            }]
        })
        nodes.append({"mesh": mesh_idx, "name": name})

    if not nodes:
        raise ValueError("No valid meshes found in STL files!")

    gltf = {
        "asset": {"version": "2.0", "generator": "NRL-2026 STL→GLB Converter"},
        "scene": 0,
        "scenes": [{"nodes": list(range(len(nodes)))}],
        "nodes": nodes,
        "meshes": meshes,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(bin_buf)}],
    }

    return pack_glb(gltf, bytes(bin_buf))


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main():
    stl_dir = r"C:\Users\asusl\OneDrive\Documents\websitehaiji\NRL-WEBSITE\NRL-2026 Robot"
    out_path = r"C:\Users\asusl\OneDrive\Documents\websitehaiji\NRL-WEBSITE\public\models\robot.glb"

    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    stl_files = sorted(glob.glob(os.path.join(stl_dir, "*.stl")))
    print(f"Found {len(stl_files)} STL files")

    mesh_list = []
    skip = 0
    for i, path in enumerate(stl_files):
        name = os.path.splitext(os.path.basename(path))[0]
        # Strip common prefix to shorten name
        name = name.replace("NRL-2026 Robot - ", "")
        try:
            verts, idxs = read_stl_binary(path)
            if verts is None or len(verts) == 0:
                skip += 1
                continue
            mesh_list.append((name, verts, idxs))
            if (i + 1) % 200 == 0:
                print(f"  Read {i + 1}/{len(stl_files)} files, {len(mesh_list)} valid meshes...")
        except Exception as e:
            skip += 1
            print(f"  SKIP {name}: {e}")

    print(f"Building GLB with {len(mesh_list)} meshes (skipped {skip})...")
    glb_bytes = build_glb(mesh_list)
    with open(out_path, "wb") as f:
        f.write(glb_bytes)
    size_mb = len(glb_bytes) / (1024 * 1024)
    print(f"Done! Wrote {out_path} ({size_mb:.1f} MB)")


if __name__ == "__main__":
    main()
