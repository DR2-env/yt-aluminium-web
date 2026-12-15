// Surface detail for finishes: brushed grain on mill and anodised aluminium, a fine satin texture on
// powder coat. Drawn on small canvases once and shared, so they cost almost nothing to load.
import * as THREE from "three";
import type { Finish } from "@/lib/finishes";

const cache = new Map<string, THREE.CanvasTexture>();

// Deterministic noise so card renders stay identical between runs.
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function texture(key: string, size: number, draw: (g: CanvasRenderingContext2D, s: number) => void): THREE.Texture {
  let base = cache.get(key);
  if (!base) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    if (g) draw(g, size);
    base = new THREE.CanvasTexture(c);
    base.wrapS = base.wrapT = THREE.RepeatWrapping;
    base.colorSpace = THREE.NoColorSpace; // data texture, not a colour
    base.anisotropy = 8;
    cache.set(key, base);
  }
  const t = base.clone();
  t.needsUpdate = true;
  return t;
}

/**
 * Streaks that run along the extrusion (vertical in texture space, which is the length of an
 * extruded profile). Grey levels scale the material roughness: lighter streaks are duller.
 */
function brushed(strength: number) {
  return texture(`brushed-${strength}`, 512, (g, s) => {
    const r = rng(11);
    g.fillStyle = "rgb(200,200,200)";
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      const x = r() * s;
      const v = 200 + (r() - 0.5) * 2 * 55 * strength;
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, 0, 0.6 + r() * 1.6, s);
    }
  });
}

/** Fine, even speckle: the soft "orange peel" of powder coat that keeps highlights satin, not glossy. */
function satin() {
  return texture("satin", 256, (g, s) => {
    const r = rng(29);
    const img = g.createImageData(s, s);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 128 + (r() - 0.5) * 90;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  });
}

/**
 * Adds surface detail to a finish material. `tile` is how many UV units one texture repeat covers:
 * extruded profiles have UVs in millimetres, hand-built models mostly 0 to 1 per face.
 */
export function applyFinishTexture(m: THREE.MeshPhysicalMaterial, f: Finish, tile: number) {
  if (f.wood) return;
  const isBare = f.type === "Mill finish" || f.type === "Anodised";
  if (isBare) {
    const t = brushed(f.type === "Mill finish" ? 1 : 0.55);
    t.repeat.set(1 / tile, 1 / tile);
    m.roughnessMap = t;
    m.roughness = Math.min(1, f.rough * 1.3); // map averages ~0.78, so the overall roughness holds
    // No material anisotropy: it blanks extruded profiles (no tangents), and the grain map is enough.
  } else if (f.type.toLowerCase().includes("powder coat")) {
    const t = satin();
    t.repeat.set(4 / tile, 4 / tile);
    m.bumpMap = t;
    m.bumpScale = 0.35;
    if (m.clearcoat) m.clearcoatRoughness = 0.5;
  }
}
