"""
Optimize the robot GLB: merge all meshes into a single mesh,
quantize positions to reduce file size significantly.
Output: public/models/robot.glb (overwrites)
"""

import os, struct, json, glob
import numpy as np

STL_DIR  = r"C:\Users\asusl\OneDrive\Documents\websitehaiji\NRL-WEBSITE\NRL-2026 Robot"
OUT_PATH = r"C:\Users\asusl\OneDrive\Documents\websitehaiji\NRL-WEBSITE\public\models\robot.glb"

# --------------- read binary STL ------------------------------------------------
def read_stl(path):
    with open(path, "rb") as f:
        f.read(80)
        n = struct.unpack("<I", f.read(4))[0]
        if n == 0:
            return None
        raw = f.read(n * 50)
    if len(raw) < n * 50:
        return None
    dt = np.dtype([("n","<f4",(3,)),("v0","<f4",(3,)),("v1","<f4",(3,)),("v2","<f4",(3,)),("a","<u2")])
    tris = np.frombuffer(raw, dtype=dt)
    # return Nx3 vertex array (3 verts per tri, flat)
    return np.concatenate([tris["v0"], tris["v1"], tris["v2"]], axis=0)

# --------------- read + merge all STLs into one soup ----------------------------
print("Reading STL files…")
all_verts = []
stl_files = sorted(glob.glob(os.path.join(STL_DIR, "*.stl")))
print(f"  {len(stl_files)} files found")

for i, p in enumerate(stl_files):
    v = read_stl(p)
    if v is not None and len(v):
        all_verts.append(v)
    if (i+1) % 300 == 0:
        print(f"  {i+1}/{len(stl_files)} read…")

vertices = np.concatenate(all_verts, axis=0).astype(np.float32)
print(f"  Total vertices: {len(vertices):,}")

# Deduplicate vertices for a smaller file
print("Deduplicating vertices…")
# round to 4 decimal places to merge near-identical verts
rounded = np.round(vertices, 4)
_, inv, counts = np.unique(rounded, axis=0, return_inverse=True, return_counts=True)
unique_verts = rounded[np.unique(inv, return_index=True)[1]]  # keep unique rows

# Build unique vertices and remap indices
unique_verts, inv = np.unique(rounded, axis=0, return_inverse=True)
unique_verts = unique_verts.astype(np.float32)
indices = inv.reshape(-1, 3).astype(np.uint32)

print(f"  Unique vertices: {len(unique_verts):,}, triangles: {len(indices):,}")

# --------------- GLB packing ---------------------------------------------------
def pack_glb(gltf_json, bin_data):
    jb = json.dumps(gltf_json, separators=(",",":")).encode()
    while len(jb) % 4: jb += b" "
    while len(bin_data) % 4: bin_data += b"\x00"
    jc = struct.pack("<II", len(jb),       0x4E4F534A) + jb
    bc = struct.pack("<II", len(bin_data), 0x004E4942) + bin_data
    total = 12 + len(jc) + len(bc)
    return struct.pack("<III", 0x46546C67, 2, total) + jc + bc

bin_buf = bytearray()

def add_bv(data, target):
    off = len(bin_buf)
    bin_buf.extend(data)
    while len(bin_buf) % 4: bin_buf.append(0)
    bv = {"buffer":0,"byteOffset":off,"byteLength":len(data),"target":target}
    idx = len(bvs); bvs.append(bv); return idx

bvs, accs = [], []

# indices
idx_data = indices.flatten().tobytes()
idx_bv = add_bv(idx_data, 34963)
accs.append({"bufferView":idx_bv,"byteOffset":0,"componentType":5125,
             "count":int(indices.size),"type":"SCALAR"})
idx_acc = 0

# positions
pos_data = unique_verts.tobytes()
mn = unique_verts.min(axis=0).tolist()
mx = unique_verts.max(axis=0).tolist()
pos_bv = add_bv(pos_data, 34962)
accs.append({"bufferView":pos_bv,"byteOffset":0,"componentType":5126,
             "count":int(len(unique_verts)),"type":"VEC3","min":mn,"max":mx})
pos_acc = 1

gltf = {
    "asset":{"version":"2.0","generator":"NRL-2026 Optimised GLB"},
    "scene":0,
    "scenes":[{"nodes":[0]}],
    "nodes":[{"mesh":0,"name":"NRL-2026-Robot"}],
    "meshes":[{"name":"NRL-2026-Robot","primitives":[{
        "attributes":{"POSITION":pos_acc},
        "indices":idx_acc,
        "mode":4
    }]}],
    "accessors":accs,
    "bufferViews":bvs,
    "buffers":[{"byteLength":len(bin_buf)}],
}

os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
glb = pack_glb(gltf, bytes(bin_buf))
with open(OUT_PATH, "wb") as f:
    f.write(glb)

print(f"Done! {OUT_PATH}  ({len(glb)/1024/1024:.1f} MB)")
