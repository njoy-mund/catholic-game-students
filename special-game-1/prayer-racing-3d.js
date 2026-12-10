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

      // Sparkle & confetti particle system for 3D
      window._sparkles3D = [];
      const sparkGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
      for (let i = 0; i < 40; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: Math.random() > 0.5 ? 0xf5b942 : 0x38bdf8, transparent: true, opacity: 0 });
        const sp = new THREE.Mesh(sparkGeo, mat);
        sp.visible = false;
        scene.add(sp);
        window._sparkles3D.push({ mesh: sp, vx: 0, vy: 0, vz: 0, life: 0 });
      }

      window._confetti3D = [];
      const confGeo = new THREE.BoxGeometry(0.3, 0.15, 0.05);
      const confColors = [0xf5b942, 0x38bdf8, 0x22c55e, 0xef4444, 0xa855f7, 0xffffff];
      for (let i = 0; i < 60; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: confColors[i % confColors.length], transparent: true, opacity: 0 });
        const cp = new THREE.Mesh(confGeo, mat);
        cp.visible = false;
        scene.add(cp);
        window._confetti3D.push({ mesh: cp, vx: 0, vy: 0, vz: 0, life: 0, rx: Math.random() * 0.1, ry: Math.random() * 0.1 });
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

    const boostGlow = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.2, 12), new THREE.MeshBasicMaterial({ color: 0xf5b942, transparent: true, opacity: 0.9 }));
    boostGlow.geometry.rotateX(-Math.PI / 2);
    boostGlow.position.set(-2.4, 0.5, 0);
    boostGlow.visible = false;
    carGroup.add(boostGlow);

    scene.add(carGroup);
    return {
      group: carGroup, wheels, flame, boostGlow,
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
    triggerConfetti(finishX) {
      if (!window._confetti3D) return;
      window._confetti3D.forEach(c => {
        c.mesh.position.set(finishX - 7, 1 + Math.random() * 3, Math.random() * 8 - 4);
        c.vx = (Math.random() - 0.5) * 6;
        c.vy = 4 + Math.random() * 6;
        c.vz = (Math.random() - 0.5) * 6;
        c.life = 1.8;
        c.mesh.visible = true;
        c.mesh.material.opacity = 1;
      });
    },
    renderFrame(playerData, botsData, speedVal, flameMode, streakActive, cameraMode = "broadcast") {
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

        if (streakActive || flameMode > 0) {
          pCar.boostGlow.visible = true;
          pCar.boostGlow.scale.set(1 + Math.random() * 0.5, 1 + Math.random() * 0.5, 1);
          if (window._sparkles3D && Math.random() > 0.4) {
            const sp = window._sparkles3D.find(s => s.life <= 0);
            if (sp) {
              sp.mesh.position.copy(pCar.group.position);
              sp.mesh.position.x -= 2 + Math.random();
              sp.mesh.position.y += Math.random() * 1.2;
              sp.mesh.position.z += (Math.random() - 0.5) * 1.5;
              sp.vx = -2 - Math.random() * 3;
              sp.vy = (Math.random() - 0.5) * 2;
              sp.vz = (Math.random() - 0.5) * 2;
              sp.life = 0.5;
              sp.mesh.visible = true;
              sp.mesh.material.opacity = 1;
            }
          }
        } else {
          pCar.boostGlow.visible = false;
        }

        if (window._sparkles3D) {
          window._sparkles3D.forEach(sp => {
            if (sp.life > 0) {
              sp.life -= 0.03;
              sp.mesh.position.x += sp.vx * 0.03;
              sp.mesh.position.y += sp.vy * 0.03;
              sp.mesh.position.z += sp.vz * 0.03;
              sp.mesh.material.opacity = Math.max(0, sp.life * 2);
              if (sp.life <= 0) sp.mesh.visible = false;
            }
          });
        }

        if (window._confetti3D) {
          window._confetti3D.forEach(c => {
            if (c.life > 0) {
              c.life -= 0.016;
              c.mesh.position.x += c.vx * 0.03;
              c.mesh.position.y += c.vy * 0.03;
              c.mesh.position.z += c.vz * 0.03;
              c.vy -= 0.15;
              c.mesh.rotation.x += c.rx;
              c.mesh.rotation.y += c.ry;
              c.mesh.material.opacity = Math.max(0, c.life / 1.8);
              if (c.life <= 0) c.mesh.visible = false;
            }
          });
        }

        if (cameraMode === "chase") {
          const targetCamX = pCar.group.position.x - 5.5;
          const targetCamY = pCar.group.position.y + 2.4;
          const targetCamZ = pCar.group.position.z;
          camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.15);
          camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.15);
          camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.15);
          camera.lookAt(pCar.group.position.x + 12, pCar.group.position.y + 0.5, pCar.group.position.z);
        } else {
          camera.position.x = THREE.MathUtils.lerp(camera.position.x, pCar.group.position.x - 7, 0.1);
          camera.position.y = THREE.MathUtils.lerp(camera.position.y, 4.5 + Math.abs(playerData.vx) * 0.01, 0.1);
          camera.position.z = THREE.MathUtils.lerp(camera.position.z, pCar.group.position.z + 8, 0.1);
          camera.lookAt(pCar.group.position.x + 3, 0.5, pCar.group.position.z);
        }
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
