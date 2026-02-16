import { Canvas, useLoader } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  Sky
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { TextureLoader, RepeatWrapping } from "three";
import { useEffect, useState } from "react";

function BuildingModel() {
  const { scene } = useGLTF("/models/building.glb");

  const grass = useLoader(TextureLoader, "/textures/Grass0053_22_L_2.jpeg");
  const concrete = useLoader(TextureLoader, "/textures/ConcreteBunker0063_1_L_1.jpeg");

  useEffect(() => {
    grass.wrapS = grass.wrapT = RepeatWrapping;
    grass.repeat.set(25, 25);

    concrete.wrapS = concrete.wrapT = RepeatWrapping;
    concrete.repeat.set(6, 6);

    scene.traverse((child) => {
      if (child.isMesh) {
        if (child.material?.name?.includes("Color_002")) {
          child.material.map = grass;
        }

        if (child.material?.name?.includes("Color_A04")) {
          child.material.map = concrete;
          child.material.color.set("#ffffff");
          child.material.roughness = 0.8;
          child.material.metalness = 0.1;
        }

        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene, grass, concrete]);

  return <primitive object={scene} scale={1.2} />;
}

export default function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ scrollBehavior: "smooth", fontFamily: "sans-serif" }}>

      {/* ================= HEADER ================= */}
      <header
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          height: "60px",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          zIndex: 100
        }}
      >
        <a
          href="#home"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            color: "black"
          }}
        >
          <img
            src="/images/logo.jpg"
            alt="logo"
            style={{ height: isMobile ? "30px" : "40px" }}
          />
          <h2 style={{ fontSize: isMobile ? "16px" : "20px", margin: 0 }}>
            Prakash <span style={{ color: "#f4b400" }}>Constructions</span>
          </h2>
        </a>

        {!isMobile && (
          <nav style={{ display: "flex", gap: "30px" }}>
            <a href="#about" style={{ textDecoration: "none", color: "#333" }}>About</a>
            <a href="#projects" style={{ textDecoration: "none", color: "#333" }}>Projects</a>
          </nav>
        )}

        {!isMobile && (
          <div style={{ fontWeight: "600", color: "#e91e63" }}>
            📞 96528 87222
          </div>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}
      <section
        id="home"
        style={{
          height: "100vh",
          position: "relative",
          marginTop: "60px"
        }}
      >
        {/* HERO TEXT */}
        <div
          style={{
            position: "absolute",
            bottom: isMobile ? "40px" : "80px",
            left: isMobile ? "20px" : "60px",
            color: "white",
            zIndex: 10,
            maxWidth: isMobile ? "90%" : "600px"
          }}
        >
          <h1
            style={{
              fontSize: "clamp(28px, 6vw, 52px)",
              marginBottom: "20px",
              textShadow: "0 5px 25px rgba(0,0,0,0.8)"
            }}
          >
            Building The Future
          </h1>

          <p
            style={{
              fontSize: "clamp(14px, 3vw, 18px)",
              lineHeight: "1.6"
            }}
          >
            Designing and delivering world-class residential and commercial spaces.
          </p>
        </div>

        <Canvas
          shadows
          camera={{
            position: isMobile ? [8, 5, 18] : [10, 6, 14],
            fov: 45
          }}
        >
          <Sky
            distance={450000}
            sunPosition={[10, 20, 10]}
            inclination={0.6}
            azimuth={0.25}
          />

          <Environment preset="sunset" />

          <directionalLight
            position={[10, 20, 10]}
            intensity={3}
            castShadow
          />

          <ambientLight intensity={0.4} />

          <BuildingModel />

          <OrbitControls enableZoom enablePan={false} />

          {!isMobile && (
            <EffectComposer>
              <Bloom intensity={0.6} />
            </EffectComposer>
          )}
        </Canvas>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section
        id="about"
        style={{
          padding: isMobile ? "80px 20px" : "120px 10%",
          background: "#f9f9f9",
          textAlign: "center"
        }}
      >
        <h2 style={{ fontSize: "clamp(28px,5vw,40px)", marginBottom: "30px" }}>
          About Prakash Constructions
        </h2>

        <p
          style={{
            maxWidth: "800px",
            margin: "auto",
            fontSize: "clamp(14px,2.5vw,18px)",
            lineHeight: "1.8",
            color: "#555"
          }}
        >
          We deliver landmark residential and commercial projects
          combining architectural excellence and structural precision
          to create sustainable, future-ready infrastructure.
        </p>
      </section>

      {/* ================= PROJECTS SECTION ================= */}
      <section
        id="projects"
        style={{
          padding: isMobile ? "80px 20px" : "120px 10%",
          background: "white"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "clamp(28px,5vw,42px)",
            marginBottom: "60px",
            fontWeight: "700"
          }}
        >
          Future <span style={{ color: "#f4b400" }}>Projects</span>
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "40px"
          }}
        >
          <ProjectCard
            image="/images/future.jpg"
            title="Luxury Residential Complex"
            description="Premium gated communities with modern architecture."
          />

          <ProjectCard
            image="/images/commericial.png"
            title="Commercial Hub"
            description="Smart office spaces designed for innovation."
          />

          <ProjectCard
            image="/images/image3.png"
            title="Future Smart Living"
            description="Upcoming eco-friendly and tech-enabled infrastructure."
          />
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ image, title, description }) {
  return (
    <div
      style={{
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        borderRadius: "12px",
        overflow: "hidden",
        transition: "0.3s"
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: "220px", objectFit: "cover" }}
      />
      <div style={{ padding: "20px" }}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
