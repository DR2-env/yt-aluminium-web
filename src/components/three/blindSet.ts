// The roller blind set sold as BL01/New: two brackets, the end insert, the chain drive end and the idle end.
// Shapes are judged from photos of the parts (no factory CAD), in millimetres. No chain: none is supplied.
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

type Mat = THREE.Material;
type Pt = [number, number];

const physical = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial(o);

export function blindSet(): THREE.Group {
  const plastic = physical({ color: 0xc9c8c2, roughness: 0.55, envMapIntensity: 0.6 });
  const plasticIn = physical({ color: 0xa9a79f, roughness: 0.6, envMapIntensity: 0.6 });
  const paint = physical({ color: 0xbfc2c6, roughness: 0.45, envMapIntensity: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.3 });
  const chrome = physical({ color: 0xd4d7dc, roughness: 0.18, metalness: 1 });
  const clear = physical({ color: 0xd6ebf7, roughness: 0.08, transparent: true, opacity: 0.55, clearcoat: 0.8 });

  const V = (x: number, y: number) => new THREE.Vector2(x, y);
  const poly = (pts: Pt[]) => new THREE.Shape(pts.map(([x, y]) => V(x, y)));
  const circle = (r: number, x = 0, y = 0) => new THREE.Shape().absarc(x, y, r, 0, Math.PI * 2, false) as THREE.Shape;
  const hole = (s: THREE.Shape, r: number, x = 0, y = 0) => s.holes.push(new THREE.Path().absarc(x, y, r, 0, Math.PI * 2, true));
  const polyHole = (s: THREE.Shape, pts: Pt[]) => s.holes.push(new THREE.Path(pts.map(([x, y]) => V(x, y))));
  const box2 = (w: number, h: number, x = 0, y = 0): Pt[] => [[x - w / 2, y - h / 2], [x - w / 2, y + h / 2], [x + w / 2, y + h / 2], [x + w / 2, y - h / 2]];
  function slot(s: THREE.Shape, x: number, y: number, w: number, h: number) {
    const p = new THREE.Path(), r = Math.min(w, h) / 2, P = Math.PI;
    if (w > h) { p.absarc(x + w / 2 - r, y, r, -P / 2, P / 2, false); p.absarc(x - w / 2 + r, y, r, P / 2, P * 1.5, false); }
    else { p.absarc(x, y + h / 2 - r, r, 0, P, false); p.absarc(x, y - h / 2 + r, r, P, P * 2, false); }
    s.holes.push(p);
  }
  function add(group: THREE.Group, geo: THREE.BufferGeometry, material: Mat) {
    const m = new THREE.Mesh(geo, material);
    m.castShadow = true;
    group.add(m);
    return m;
  }

  // Extrude a shape with softened edges; the result spans 0..depth on +z.
  function solid(shape: THREE.Shape, depth: number, bevel = 0.35) {
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: depth - bevel * 2, curveSegments: 40,
      bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 1,
    });
    g.translate(0, 0, bevel);
    return toCreasedNormals(g, Math.PI / 10);
  }
  // Face plate: shape drawn in (z, y), thickness runs along +x from x0.
  function slab(group: THREE.Group, shape: THREE.Shape, x0: number, depth: number, material: Mat, bevel?: number) {
    const g = solid(shape, depth, bevel);
    g.rotateY(Math.PI / 2);
    g.translate(x0, 0, 0);
    return add(group, g, material);
  }
  // Solid or hollow round bar along x, with chamfered ends.
  function bar(group: THREE.Group, r: number, x0: number, x1: number, material: Mat, inner = 0, c = 0.4) {
    const pts = [V(inner, x0), V(r - c, x0), V(r, x0 + c), V(r, x1 - c), V(r - c, x1), V(inner, x1)];
    if (inner) pts.push(V(inner, x0));
    const g = toCreasedNormals(new THREE.LatheGeometry(pts, 64), Math.PI / 5);
    g.rotateZ(-Math.PI / 2);
    return add(group, g, material);
  }
  // Thin radial fin from x0 to x1 with a rounded shoulder at the `tip` end.
  function fin(group: THREE.Group, x0: number, x1: number, r0: number, r1: number, deg: number, thick: number, tip = 1) {
    const s = new THREE.Shape(), a = tip > 0 ? x0 : x1, b = tip > 0 ? x1 : x0, round = 7 * tip;
    s.moveTo(a, r0); s.lineTo(a, r1); s.lineTo(b - round, r1); s.quadraticCurveTo(b, r1, b, r1 - 6); s.lineTo(b, r0);
    const g = solid(s, thick, 0.3);
    g.translate(0, 0, -thick / 2);
    g.rotateX((deg * Math.PI) / 180);
    add(group, g, plastic);
  }
  function cog(teeth: number, outer: number, inner: number) {
    const pts: Pt[] = [];
    for (let i = 0; i < teeth; i++) {
      const step = (Math.PI * 2) / teeth;
      ([[0.08, inner], [0.28, outer], [0.62, outer], [0.82, inner]] as Pt[]).forEach(([f, r]) => {
        pts.push([Math.cos((i + f) * step) * r, Math.sin((i + f) * step) * r]);
      });
    }
    return poly(pts);
  }

  /* Bracket plate. The axle is at the origin, the screw flange is 42 above it.
     dir: which way the flange and tongue point along x. */
  function bracket(dir: number, isDrive: boolean) {
    const g = new THREE.Group();
    const s = new THREE.Shape();
    s.moveTo(-23, 43); s.lineTo(-23, 38); s.lineTo(-27, 37); s.lineTo(-25, 0);
    s.absarc(0, 0, 25, Math.PI, Math.PI * 2, false);
    s.lineTo(27, 37); s.lineTo(23, 38); s.lineTo(23, 43); s.closePath();
    slot(s, -14.5, 28, 8.5, 5); slot(s, 14.5, 28, 8.5, 5);
    hole(s, 2.1, -18, 35.5); hole(s, 2.8, 0, 34); hole(s, 2.1, 18, 35.5);
    if (isDrive) { polyHole(s, box2(9, 9, 0, -9.5)); hole(s, 2, -12, -11); }
    else { polyHole(s, box2(15.4, 15.4)); hole(s, 2, 0, -18); hole(s, 2, 14, -12); }
    slab(g, s, -1, 2, paint);
    if (!isDrive) {
      const t = new THREE.TorusGeometry(13, 0.55, 12, 72);
      t.rotateY(Math.PI / 2); t.translate(1.1, 0, 0); add(g, t, paint);
    }
    // screw flange, drawn in (depth, width) then laid flat
    const f = new THREE.Shape();
    f.moveTo(0, -27); f.lineTo(20 * dir, -29); f.quadraticCurveTo(23 * dir, -29, 23 * dir, -26);
    f.lineTo(23 * dir, -2); f.lineTo(20 * dir, -1.5); f.lineTo(20 * dir, 1.5); f.lineTo(23 * dir, 2);
    f.lineTo(23 * dir, 26); f.quadraticCurveTo(23 * dir, 29, 20 * dir, 29); f.lineTo(0, 27); f.closePath();
    slot(f, 12 * dir, -20, 9, 4.5); slot(f, 12 * dir, 20, 9, 4.5); slot(f, 16 * dir, 0, 3.5, 14);
    hole(f, 1.6, 8 * dir, -4.5); hole(f, 1.6, 8 * dir, 4.5);
    const fg = solid(f, 2);
    fg.rotateX(-Math.PI / 2); fg.translate(0, 41, 0); add(g, fg, paint);
    if (isDrive) {
      const tongue = new THREE.Shape();
      tongue.moveTo(0, -4.5); tongue.lineTo(9, -4.5); tongue.quadraticCurveTo(10.5, -4.5, 10.5, -3);
      tongue.lineTo(10.5, 3); tongue.quadraticCurveTo(10.5, 4.5, 9, 4.5); tongue.lineTo(0, 4.5); tongue.closePath();
      const tg = solid(tongue, 2);
      tg.translate(0.5, 0, -1); add(g, tg, paint);
    }
    return g;
  }

  /* Insert that clips into the end bracket. Its back face sits at x = 0, pin channel points up. */
  function insert() {
    const g = new THREE.Group();
    const disc = circle(24.5);
    hole(disc, 2.5); polyHole(disc, box2(2.6, 6.5, -9.5, 0)); polyHole(disc, box2(2.6, 6.5, 9.5, 0));
    slab(g, disc, -2.5, 2.5, plastic, 0.5);
    [1, -1].forEach((m) => {
      const pts: Pt[] = [[-3, 14], [-13, 18]];
      for (let a = 126; a <= 234; a += 6) pts.push([22 * Math.cos((a * Math.PI) / 180), 22 * Math.sin((a * Math.PI) / 180)]);
      pts.push([-1, -12.5], [-5.5, -7], [-7, -3.5], [-7, 3.5], [-4.5, 6], [-3, 6.5]);
      const seg = poly(pts.map(([x, y]) => [x * m, y]));
      polyHole(seg, box2(2.6, 6.5, -9.5 * m, 0));
      slab(g, seg, -5.5, 3.2, plastic, 0.5);
    });
    const clip = poly(box2(15, 15));
    polyHole(clip, box2(12, 12));
    slab(g, clip, 0, 6, plasticIn);
    const boss = circle(4); hole(boss, 2.5);
    slab(g, boss, 0, 5, plasticIn);
    return g;
  }

  /* Chain drive end. Outer face at x = 0, finned plug runs along +x, chain loop hangs down. */
  function drive() {
    const g = new THREE.Group();
    const head = new THREE.Group();
    const gap = (52 * Math.PI) / 180, top = Math.PI / 2;
    // drawn with the chain loop upwards, then turned over
    const outer = circle(25); hole(outer, 6.6);
    slab(head, outer, 0, 2.6, plastic, 0.7);
    slab(head, circle(25), 8.4, 2.6, plastic, 0.7);
    const rim = new THREE.Shape();
    rim.absarc(0, 0, 25, top + gap, top - gap + Math.PI * 2, false);
    rim.absarc(0, 0, 22.6, top - gap + Math.PI * 2, top + gap, true);
    slab(head, rim, 2, 7, plastic);
    const sprocket = cog(14, 22, 17.5);
    hole(sprocket, 7);
    slab(head, sprocket, 2.8, 5.4, plasticIn);
    const loop = new THREE.Shape();
    loop.moveTo(-20, 15); loop.lineTo(-20, 29); loop.quadraticCurveTo(0, 41, 20, 29); loop.lineTo(20, 15);
    loop.lineTo(16.5, 18.5); loop.lineTo(15, 25); loop.quadraticCurveTo(0, 35.5, -15, 25); loop.lineTo(-16.5, 18.5);
    loop.closePath();
    slab(head, loop, 0.3, 10.4, plastic, 0.7);
    const hub = circle(13); hole(hub, 6.6);
    slab(head, hub, -1.2, 1.4, plastic, 0.4);
    // socket that takes the bracket tongue: cross shaped, tongue is 2 x 9
    const socket = circle(6.6);
    polyHole(socket, [[-1.5, 5.5], [1.5, 5.5], [1.5, 1.5], [5.5, 1.5], [5.5, -1.5], [1.5, -1.5], [1.5, -5.5], [-1.5, -5.5], [-1.5, -1.5], [-5.5, -1.5], [-5.5, 1.5], [-1.5, 1.5]]);
    slab(head, socket, -0.8, 9.2, plasticIn, 0.2);
    slab(head, poly(box2(17, 6.5, 0, 17.5)), -0.5, 0.7, plastic, 0.2); // raised name plate
    [-9.8, 9.8].forEach((z) => { const d = bar(head, 1.4, -1.5, -1.1, plasticIn, 0, 0.1); d.position.z = z; });
    head.rotation.x = Math.PI;
    g.add(head);

    bar(g, 18, 10.8, 13, plastic, 0, 0.6);
    bar(g, 12.5, 12.6, 40, plastic, 10.6);
    // two fins either side of the tube's top and bottom ribs
    [25, 65, 115, 155, 205, 245, 295, 335].forEach((deg) => fin(g, 12.8, 39, 12.2, 16.2, deg, 1.5));
    bar(g, 7.6, 12.8, 52, plastic, 0, 0.8);
    bar(g, 1.4, 51.8, 52.15, chrome, 0, 0.1);
    return g;
  }

  /* Idle end. The pin tip is at x = 0 and the part runs towards -x. */
  function idler() {
    const g = new THREE.Group();
    bar(g, 2.1, -8, 0, chrome, 0, 0.5);
    slab(g, cog(12, 5.2, 3.9), -13.6, 6.6, plastic, 0.3);
    bar(g, 6.2, -21, -13.4, plastic);
    const pts: Pt[] = [], centres = [45, 135, 225, 315];
    for (let a = 0; a < 360; a += 1) {
      const d = Math.min(...centres.map((c) => Math.min(Math.abs(a - c), 360 - Math.abs(a - c))));
      let r = 17.8;
      if (d <= 20) r = 23.6 + 0.9 * Math.abs(Math.sin((d * Math.PI) / 6.7));
      else if (d < 30) r = THREE.MathUtils.lerp(23.6, 17.8, (d - 20) / 10);
      pts.push([r * Math.cos((a * Math.PI) / 180), r * Math.sin((a * Math.PI) / 180)]);
    }
    const wheel = poly(pts);
    hole(wheel, 8);
    slab(g, wheel, -23.5, 2.5, clear, 0.6);
    const flange = circle(17.5);
    hole(flange, 7); // the sprung end slides through here
    for (let a = 0; a < 360; a += 60) hole(flange, 0.9, 15 * Math.cos((a * Math.PI) / 180), 15 * Math.sin((a * Math.PI) / 180));
    slab(g, flange, -25.6, 2.2, plastic, 0.5);
    fin(g, -62, -25.4, 8, 16, 90, 1.6, -1);
    fin(g, -62, -25.4, 8, 16, -90, 1.6, -1);
    [0, 154, 206].forEach((deg) => fin(g, -60, -25.4, 8, 13.4, deg, 1.4, -1));
    bar(g, 9.3, -39, -25.4, plastic);
    bar(g, 7.9, -82, -25.4, plastic, 0, 1);
    const magnet = new THREE.CylinderGeometry(2.6, 2.6, 1.4, 40);
    magnet.translate(-31, 9.4, 0);
    add(g, magnet, chrome);
    return g;
  }

  // Laid out as the set comes: brackets behind, the two ends in front.
  const set = new THREE.Group();
  const place = (parts: THREE.Group[], x: number, z: number, turn: number) => {
    const g = new THREE.Group();
    g.add(...parts);
    g.rotation.y = turn;
    g.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(g);
    const centre = box.getCenter(new THREE.Vector3());
    g.position.set(x - centre.x, -box.min.y, z - centre.z);
    set.add(g);
  };
  const plug = insert();
  plug.position.x = -1;
  place([bracket(1, true)], -40, -38, -Math.PI / 2 + 0.25);
  place([bracket(-1, false), plug], 34, -38, Math.PI / 2 - 0.25);
  place([drive()], -40, 34, 0.55);
  place([idler()], 45, 40, -0.3);
  return set;
}
