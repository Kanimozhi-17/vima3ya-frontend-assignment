import { useEffect, useRef, useState } from "react";

const ModelViewer = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let animationId: number;
    let rendererInstance: any;

    const init = async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");

      if (!mountRef.current) return;

      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;

      // Scene
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x1a1a2e);

      // Camera
      const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
      camera.position.set(4, 2, 6);
      camera.lookAt(0, 0, 0);

      // Renderer
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(window.devicePixelRatio);
      renderer.shadowMap.enabled = true;
      rendererInstance = renderer;
      mountRef.current.appendChild(renderer.domElement);

      // OrbitControls
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;

      // Lights
      const ambient = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambient);

      const dirLight = new THREE.DirectionalLight(0xffffff, 2);
      dirLight.position.set(5, 10, 5);
      dirLight.castShadow = true;
      scene.add(dirLight);

      const fillLight = new THREE.PointLight(0x4488ff, 1.5, 50);
      fillLight.position.set(-5, 3, -5);
      scene.add(fillLight);

      // Ground (optional visual reference)
      const groundGeo = new THREE.PlaneGeometry(20, 20);
      const groundMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
      const ground = new THREE.Mesh(groundGeo, groundMat);
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = -1.5;
      ground.receiveShadow = true;
      scene.add(ground);

      // Load GLB
      const loader = new GLTFLoader();

      loader.load(
        "/model.glb",
        (gltf) => {
          const model = gltf.scene;

          // Center the model
          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          model.position.sub(center);

          // Enable shadows on all meshes
          model.traverse((child: any) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });

          scene.add(model);
          setLoading(false);

          // ✅ animate defined BEFORE it's called, outside loader
          const animate = () => {
            animationId = requestAnimationFrame(animate);
            // Tyre rolling: spin around Z axis (cylinder exported from Blender = Z up)
            model.rotation.z += 0.02;
            controls.update();
            renderer.render(scene, camera);
          };

          animate(); // ✅ called after definition
        },
        (progress) => {
          console.log("Loading:", (progress.loaded / progress.total) * 100 + "%");
        },
        (error) => {
          console.error("GLB load error:", error);
        }
      );

      // Resize handler
      const onResize = () => {
        if (!mountRef.current) return;
        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);
    };

    init();

    return () => {
      cancelAnimationFrame(animationId);
      if (rendererInstance) {
        rendererInstance.dispose();
        if (mountRef.current?.contains(rendererInstance.domElement)) {
          mountRef.current.removeChild(rendererInstance.domElement);
        }
      }
    };
  }, []);

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
    <div style={{ width: "95vw", height: "95vh", position: "relative", overflow: "hidden" , }}>
      {loading && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "#ffffff",
            fontSize: "1.2rem",
            fontFamily: "sans-serif",
            background: "rgba(0,0,0,0.5)",
            padding: "12px 24px",
            borderRadius: "8px",
          }}
        >
          Loading 3D Model...
        </div>
      )}
      <div ref={mountRef} style={{ width: "100%", height: "100%" }} />
    </div>
    </div>
  );
};

export default ModelViewer;