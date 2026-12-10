// prayer-racing-3d.js - Three.js 3D sports/saint-racer car model, dynamic angled track camera, 4 spinning wheels, headlights, taillights, steering tilt, and 3D boost flames.
(function() {
  if (typeof THREE === "undefined") {
    window.PrayerRacing3D = null;
    return;
  }

  let scene, camera, renderer;
  let speedParticles3D = [];

  function init3D(hostElement) {
    if (!hostElement) return false;
    try {
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0b0e1a);
      scene.fog = new THREE.FogExp2(0x0b0e1a, 0.015);

      camera = new THREE.PerspectiveCamera(50, 1000 / 390, 0.1, 1000);
      camera.position.set(-8, 6, 12);
      camera.lookAt(5, 0, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setSize(1000, 390, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';

      hostElement.innerHTML = "";
      hostElement.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
      dirLight.position.set(20, 30, 20);
      scene.add(dirLight);

      // Road Plane
      const roadGeo = new THREE.PlaneGeometry(120, 16);
      const roadMat = new THREE.MeshStandardMaterial({ color: 0x1c2237, roughness: 0.8 });
      const roadMesh = new THREE.Mesh(roadGeo, roadMat);
      roadMesh.rotation.x = -Math.PI / 2;
      roadMesh.position.set(50, -0.05, 0);
      scene.add(roadMesh);

      // Grass Shoulders
      const grassGeo = new THREE.PlaneGeometry(120, 24);
      const grassMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.9 });
      const grass1 = new THREE.Mesh(grassGeo, grassMat); grass1.rotation.x = -Math.PI / 2; grass1.position.set(50, -0.1, -20);
      const grass2 = new THREE.Mesh(grassGeo, grassMat); grass2.rotation.x = -Math.PI / 2; grass2.position.set(50, -0.1, 20);
      scene.add(grass1, grass2);

      // Finish Line
      const finishGroup = new THREE.Group();
      for (let i = 0; i < 8; i++) {
        const box = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.05), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xffffff : 0x0b0e1a }));
        box.position.set(89, i * 0.4 - 1.6, 0);
        finishGroup.add(box);
      }
      scene.add(finishGroup);

      // Speed particles
      const pGeo = new THREE.BoxGeometry(1.5, 0.08, 0.08);
      const pMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      for (let i = 0; i < 20; i++) {
        const p = new THREE.Mesh(pGeo, pMat);
        p.position.set(Math.random() * 100 - 10, Math.random() * 4, Math.random() * 12 - 6);
        scene.add(p);
        speedParticles3D.push(p);
      }
      return true;
    } catch (e) { return false; }
  }

  function createCar3D(label, bodyHex, stripeHex) {
    const carGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.7, 1.6), new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.3, metalness: 0.7 }));
    body.position.y = 0.5;
    carGroup.add(body);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 1.4), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 }));
    cabin.position.set(-0.2, 1.0, 0);
    carGroup.add(cabin);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.72, 0.4), new THREE.MeshStandardMaterial({ color: stripeHex }));
    stripe.position.set(0, 0.51, 0);
    carGroup.add(stripe);

    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.28, 24);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x090d16 });
    const wheels = [[1.0, 0.32, 0.85], [1.0, 0.32, -0.85], [-1.0, 0.32, 0.85], [-1.0, 0.32, -0.85]].map(pos => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(...pos);
      carGroup.add(w);
      return w;
    });

    const hlMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.3), hlMat); hl1.position.set(1.61, 0.5, 0.5);
    const hl2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.3), hlMat); hl2.position.set(1.61, 0.5, -0.5);
    const tlMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const tl1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.3), tlMat); tl1.position.set(-1.61, 0.5, 0.5);
    const tl2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.3), tlMat); tl2.position.set(-1.61, 0.5, -0.5);
    carGroup.add(hl1, hl2, tl1, tl2);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.8, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.8 }));
    flame.geometry.rotateX(-Math.PI / 2);
    flame.position.set(-2.2, 0.5, 0);
    flame.visible = false;
    carGroup.add(flame);

    scene.add(carGroup);
    return {
      group: carGroup, wheels, flame,
      repaint(bHex, sHex) {
        body.material.color.setHex(bHex);
        stripe.material.color.setHex(sHex);
      }
    };
  }

  window.PrayerRacing3D = {
    isAvailable() { return typeof THREE !== "undefined"; },
    init(host) { return init3D(host); },
    createCar(label, bHex, sHex) { return createCar3D(label, bHex, sHex); },
    renderFrame(playerData, botsData, speedVal, flameMode) {
      if (!renderer || !scene || !camera) return;
      if (playerData && playerData.car3d) {
        const pCar = playerData.car3d;
        pCar.group.position.set(playerData.x * 0.09 - 7, 0, playerData.zLane);
        pCar.group.rotation.y = playerData.vx * 0.002;
        pCar.group.rotation.z = Math.sin(performance.now() * 0.01) * 0.04;
        pCar.wheels.forEach(w => w.rotation.x += speedVal * 0.05);
        if (flameMode > 0) {
          pCar.flame.visible = true;
          pCar.flame.scale.set(1 + Math.random() * 0.4, flameMode === 2 ? 2.2 : 1.2, 1);
          pCar.flame.material.color.setHex(flameMode === 2 ? 0xf5b942 : 0x38bdf8);
        } else {
          pCar.flame.visible = false;
        }
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, pCar.group.position.x - 7, 0.1);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, 4.5 + Math.abs(playerData.vx) * 0.01, 0.1);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, pCar.group.position.z + 8, 0.1);
        camera.lookAt(pCar.group.position.x + 3, 0.5, pCar.group.position.z);
      }
      if (botsData) {
        botsData.forEach(b => {
          if (b.car3d) {
            b.car3d.group.position.set(b.x * 0.09 - 7, 0, b.zLane);
            b.car3d.wheels.forEach(w => w.rotation.x += 0.2);
          }
        });
      }
      speedParticles3D.forEach(p => {
        p.position.x -= speedVal * 0.02;
        if (p.position.x < -10) p.position.x = 90;
      });
      renderer.render(scene, camera);
    }
  };

})();
