// Park buildings on the Mapbox map (Three.js custom layer).
// PARK_GLB (js/parkModel.js) is the building exteriors from SGIP3_FullPark.blend, gzip + base64, already
// positioned in metres from SITE_CENTER (X east, Y up, Z south). On load everything is merged into one
// mesh per colour, so the whole park draws in about 30 calls.
(function (root) {
  const T = root.THREE;

  async function unpack(b64) {
    const bin = atob(b64), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const stream = new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).arrayBuffer();
  }

  function mergeByColour(model) {
    model.updateMatrixWorld(true);
    const groups = new Map(), v = new T.Vector3();
    model.traverse(o => {
      if (!o.isMesh) return;
      const m = o.material, key = m.color.getHexString() + m.metalness + m.roughness;
      let g = groups.get(key);
      if (!g) groups.set(key, g = { material: m, parts: [], verts: 0, idx: 0 });
      g.parts.push(o); g.verts += o.geometry.attributes.position.count; g.idx += o.geometry.index.count;
    });
    const out = new T.Group();
    for (const g of groups.values()) {
      const pos = new Float32Array(g.verts * 3), idx = new Uint32Array(g.idx); let vo = 0, io = 0;
      for (const o of g.parts) {
        const p = o.geometry.attributes.position, ix = o.geometry.index.array;
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); pos[(vo + i) * 3] = v.x; pos[(vo + i) * 3 + 1] = v.y; pos[(vo + i) * 3 + 2] = v.z; }
        for (let i = 0; i < ix.length; i++) idx[io + i] = ix[i] + vo;
        vo += p.count; io += ix.length; o.geometry.dispose();
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setIndex(new T.BufferAttribute(idx, 1));
      g.material.flatShading = true;      // the model carries no normals
      g.material.side = T.DoubleSide;
      const mesh = new T.Mesh(geo, g.material); mesh.frustumCulled = false; out.add(mesh);
    }
    return out;
  }

  root.createSiteBuildingsLayer = function () {
    let camera, scene, renderer, origin, scale;
    return {
      id: 'site-buildings-3d', type: 'custom', renderingMode: '3d',
      onAdd(map, gl) {
        camera = new T.Camera(); scene = new T.Scene();
        scene.add(new T.HemisphereLight(0xdfeaff, 0x8d8a7e, .62));
        const sun = new T.DirectionalLight(0xfff1dc, .62); sun.position.set(-70, 120, 90); scene.add(sun);
        const fill = new T.DirectionalLight(0xdfe9ff, .16); fill.position.set(80, 40, -60); scene.add(fill);
        origin = root.mapboxgl.MercatorCoordinate.fromLngLat(SITE_CENTER, 0);
        scale = origin.meterInMercatorCoordinateUnits();
        renderer = new T.WebGLRenderer({ canvas: map.getCanvas(), context: gl, antialias: true });
        renderer.autoClear = false;
        renderer.outputEncoding = T.sRGBEncoding;
        unpack(PARK_GLB)
          .then(buf => new Promise((ok, fail) => new T.GLTFLoader().parse(buf, '', ok, fail)))
          .then(gltf => { scene.add(mergeByColour(gltf.scene)); map.triggerRepaint(); })
          .catch(e => console.error('Park buildings failed to load:', e));
      },
      render(gl, matrix) {
        const s = scale, o = origin;
        const l = new T.Matrix4().set(s, 0, 0, o.x,  0, 0, s, o.y,  0, s, 0, o.z,  0, 0, 0, 1);
        camera.projectionMatrix.fromArray(matrix).multiply(l);
        camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
        const vp = gl.getParameter(gl.VIEWPORT);
        renderer.setViewport(vp[0], vp[1], vp[2], vp[3]);
        renderer.resetState();
        renderer.render(scene, camera);
      }
    };
  };
})(window);
