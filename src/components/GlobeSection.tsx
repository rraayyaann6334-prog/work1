"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import * as THREE from "three";
import { ArrowRight, MapPin, RotateCw, Pause, RotateCcw } from "lucide-react";

interface GlobeDest {
  name: string;
  slug: string;
  lat: number;
  lon: number;
  region: string;
}

import { DESTINATIONS as GLOBE_DESTINATIONS } from "@/data/destinations";

const GLOBE_ROUTES: [string, string][] = [
  ["dubai", "france"],
  ["dubai", "singapore"],
  ["dubai", "switzerland"],
  ["dubai", "maldives"],
  ["dubai", "turkey"],
  ["singapore", "malaysia"],
];

const GLOBE_RADIUS = 1.62;
const RING_RADIUS = GLOBE_RADIUS + 0.17;
const AXIAL_TILT = (23.5 * Math.PI) / 180;

function latLonToVec3(lat: number, lon: number, r = GLOBE_RADIUS + 0.025): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

export default function GlobeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<GlobeDest>(GLOBE_DESTINATIONS[0]);
  const [autoRotate, setAutoRotate] = useState(true);

  const autoRotateRef = useRef(true);
  const selectedSlugRef = useRef(GLOBE_DESTINATIONS[0].slug);
  const targetLonRef = useRef<number | null>(null);
  const resetViewRef = useRef(false);
  const scrollOffsetRef = useRef(0);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    selectedSlugRef.current = selected.slug;
  }, [selected]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = Math.min(container.clientWidth || 500, 520);
    const height = Math.round(width * 1.06);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0.25, 0.55, 9.2);
    camera.lookAt(0, -0.3, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Warm luxury showroom lighting
    scene.add(new THREE.AmbientLight(0xfff9ee, 1.25));

    const keyLight = new THREE.DirectionalLight(0xfff3d8, 2.4);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe4eff5, 0.95);
    fillLight.position.set(-6, 2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xc49a43, 1.05);
    rimLight.position.set(-3, -1, -5);
    scene.add(rimLight);

    const brassMaterial = new THREE.MeshStandardMaterial({
      color: 0xc89a3d,
      metalness: 0.82,
      roughness: 0.25,
    });

    const darkBronzeMaterial = new THREE.MeshStandardMaterial({
      color: 0x4b3515,
      metalness: 0.68,
      roughness: 0.44,
    });

    // =========================================================
    // 1. STATIONARY LOWER BRASS SUPPORT ASSEMBLY (NEVER rotates!)
    // =========================================================
    const stationaryAssembly = new THREE.Group();
    stationaryAssembly.position.y = 0.25;
    scene.add(stationaryAssembly);

    // Wide stepped circular antique brass base
    const baseRim = new THREE.Mesh(
      new THREE.CylinderGeometry(1.26, 1.42, 0.24, 72),
      brassMaterial
    );
    baseRim.position.y = -2.68;
    stationaryAssembly.add(baseRim);

    const baseCenter = new THREE.Mesh(
      new THREE.CylinderGeometry(1.16, 1.18, 0.06, 72),
      darkBronzeMaterial
    );
    baseCenter.position.y = -2.55;
    stationaryAssembly.add(baseCenter);

    // Turned bell-shaped vertical antique brass pedestal
    const pedestalPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.72, 0.0),
      new THREE.Vector2(0.7, 0.09),
      new THREE.Vector2(0.58, 0.18),
      new THREE.Vector2(0.46, 0.36),
      new THREE.Vector2(0.28, 0.52),
      new THREE.Vector2(0.18, 0.68),
      new THREE.Vector2(0.23, 0.74),
      new THREE.Vector2(0.15, 0.84),
      new THREE.Vector2(0.13, 0.96),
      new THREE.Vector2(0.0, 0.96),
    ];
    const pedestal = new THREE.Mesh(
      new THREE.LatheGeometry(pedestalPoints, 56),
      brassMaterial
    );
    pedestal.position.y = -2.54;
    stationaryAssembly.add(pedestal);

    // Mounting collar joining pedestal to the LOWER semicircular brass cradle
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.16, 0.18, 32),
      brassMaterial
    );
    collar.position.y = -RING_RADIUS + 0.02;
    stationaryAssembly.add(collar);

    // LOWER semicircular brass meridian cradle ONLY (upper arch removed!)
    const lowerCradleGroup = new THREE.Group();
    lowerCradleGroup.rotation.z = AXIAL_TILT;
    stationaryAssembly.add(lowerCradleGroup);

    const lowerArcGeo = new THREE.TorusGeometry(RING_RADIUS, 0.06, 24, 96, Math.PI);
    const lowerArc = new THREE.Mesh(lowerArcGeo, brassMaterial);
    // Rotate so the arc cradles the BOTTOM half of the globe (open top!)
    lowerArc.rotation.z = Math.PI;
    lowerCradleGroup.add(lowerArc);

    // Bottom south-pole brass axle connecting globe to lower cradle
    const southAxle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.24, 24),
      brassMaterial
    );
    southAxle.position.y = -(GLOBE_RADIUS + 0.09);
    lowerCradleGroup.add(southAxle);

    // =========================================================
    // 2. INDEPENDENT ROTATING GLOBE PIVOT (ONLY THIS ROTATES!)
    // =========================================================
    const tiltedPivot = new THREE.Group();
    tiltedPivot.position.y = 0.25;
    tiltedPivot.rotation.z = AXIAL_TILT;
    scene.add(tiltedPivot);

    const rotatingGlobePivot = new THREE.Group();
    rotatingGlobePivot.rotation.y = -((55.3 + 90) * Math.PI) / 180;
    tiltedPivot.add(rotatingGlobePivot);

    const loader = new THREE.TextureLoader();
    const mapTex = loader.load("/images/vintage-globe-map.jpg");
    mapTex.colorSpace = THREE.SRGBColorSpace;
    mapTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const globeSphere = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS, 80, 80),
      new THREE.MeshStandardMaterial({
        map: mapTex,
        roughness: 0.36,
        metalness: 0.04,
      })
    );
    rotatingGlobePivot.add(globeSphere);

    // Attached destination markers + pulsing ring for active destination
    const markerEntries: {
      slug: string;
      dot: THREE.Mesh;
      pulseRing: THREE.Mesh;
    }[] = [];

    const dotGeo = new THREE.SphereGeometry(0.038, 16, 16);
    const pulseGeo = new THREE.RingGeometry(0.055, 0.088, 28);

    GLOBE_DESTINATIONS.forEach((d) => {
      const pos = latLonToVec3(d.lat, d.lon, GLOBE_RADIUS + 0.025);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0xc49a43 });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pos);
      rotatingGlobePivot.add(dot);

      const pulseMat = new THREE.MeshBasicMaterial({
        color: 0xe5c16e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      });
      const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
      pulseRing.position.copy(pos);
      pulseRing.lookAt(pos.clone().multiplyScalar(2));
      rotatingGlobePivot.add(pulseRing);

      markerEntries.push({ slug: d.slug, dot, pulseRing });
    });

    // Illustrative champagne-gold curved flight routes attached to rotating globe
    const routeMat = new THREE.LineBasicMaterial({
      color: 0xc49a43,
      transparent: true,
      opacity: 0.58,
    });
    GLOBE_ROUTES.forEach(([fromSlug, toSlug]) => {
      const from = GLOBE_DESTINATIONS.find((d) => d.slug === fromSlug);
      const to = GLOBE_DESTINATIONS.find((d) => d.slug === toSlug);
      if (!from || !to) return;
      const start = latLonToVec3(from.lat, from.lon, GLOBE_RADIUS + 0.025);
      const end = latLonToVec3(to.lat, to.lon, GLOBE_RADIUS + 0.025);
      const dist = start.distanceTo(end);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + 0.18 + dist * 0.12);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
        routeMat
      );
      rotatingGlobePivot.add(line);
    });

    // Subtle scroll-controlled rotation listener (never hijacks scroll)
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const delta = window.scrollY - lastScrollY;
        scrollOffsetRef.current += delta * 0.0022;
      }
      lastScrollY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Natural drag rotation & smooth inertia
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let inactivityTimer: ReturnType<typeof setTimeout> | null = null;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      velX = 0;
      velY = 0;
      targetLonRef.current = null;
      setAutoRotate(false);
      if (inactivityTimer) clearTimeout(inactivityTimer);
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      velY = dx * 0.0075;
      velX = dy * 0.0045;
      rotatingGlobePivot.rotation.y += velY;
      rotatingGlobePivot.rotation.x = Math.max(
        -0.55,
        Math.min(0.55, rotatingGlobePivot.rotation.x + velX)
      );
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      inactivityTimer = setTimeout(() => {
        setAutoRotate(true);
      }, 4000);
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.style.touchAction = "none";
    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let time = 0;
    let isVisible = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      time += 0.04;

      if (resetViewRef.current) {
        targetLonRef.current = -((55.3 + 90) * Math.PI) / 180;
        rotatingGlobePivot.rotation.x += (0 - rotatingGlobePivot.rotation.x) * 0.08;
        resetViewRef.current = false;
      }

      if (targetLonRef.current !== null) {
        rotatingGlobePivot.rotation.y +=
          (targetLonRef.current - rotatingGlobePivot.rotation.y) * 0.07;
        if (Math.abs(targetLonRef.current - rotatingGlobePivot.rotation.y) < 0.003) {
          targetLonRef.current = null;
        }
      } else if (!dragging) {
        if (Math.abs(scrollOffsetRef.current) > 0.0001) {
          rotatingGlobePivot.rotation.y += scrollOffsetRef.current * 0.25;
          scrollOffsetRef.current *= 0.75;
        }
        if (Math.abs(velY) > 0.0002 || Math.abs(velX) > 0.0002) {
          rotatingGlobePivot.rotation.y += velY;
          rotatingGlobePivot.rotation.x = Math.max(
            -0.55,
            Math.min(0.55, rotatingGlobePivot.rotation.x + velX)
          );
          velY *= 0.94;
          velX *= 0.92;
        } else if (autoRotateRef.current && !prefersReduced) {
          rotatingGlobePivot.rotation.y += 0.0018;
        }
      }

      // Pulse active champagne-gold marker
      const pulse = 0.5 + 0.5 * Math.sin(time * 2.4);
      markerEntries.forEach(({ slug, dot, pulseRing }) => {
        const isActive = slug === selectedSlugRef.current;
        const dotMat = dot.material as THREE.MeshBasicMaterial;
        const ringMat = pulseRing.material as THREE.MeshBasicMaterial;
        if (isActive) {
          dot.scale.setScalar(1.45);
          dotMat.color.setHex(0xfff4d0);
          pulseRing.scale.setScalar(1 + pulse * 0.85);
          ringMat.opacity = 0.9 - pulse * 0.55;
        } else {
          dot.scale.setScalar(0.85);
          dotMat.color.setHex(0xc49a43);
          ringMat.opacity = 0;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
      if (inactivityTimer) clearTimeout(inactivityTimer);
      window.removeEventListener("scroll", onScroll);
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      renderer.dispose();
    };
  }, []);

  const focusDestination = (d: GlobeDest) => {
    setSelected(d);
    setAutoRotate(false);
    targetLonRef.current = -((d.lon + 90) * Math.PI) / 180;
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF8F2] py-20 md:py-24 text-[#191919] border-y border-[#E8DFCE]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Luxury Ivory & Champagne Gold Theme */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#A87520] uppercase">
              Global Connections
            </span>
            <h2 className="mt-2.5 font-serif text-[38px] sm:text-[46px] font-semibold leading-[1.08] text-[#191919]">
              Explore the World{" "}
              <span className="italic font-normal text-[#A87520]">
                with AMAR
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#77736C]">
              Spin the globe independently inside its lower antique brass
              cradle, or select a destination below to highlight it on the map.
            </p>

            {/* Destination selector chips (all 9 featured destinations) */}
            <div className="mt-6 flex flex-wrap gap-2">
              {GLOBE_DESTINATIONS.map((d) => (
                <button
                  key={d.slug}
                  type="button"
                  onClick={() => focusDestination(d)}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                    selected.slug === d.slug
                      ? "bg-[#C49A43] text-white shadow-[0_6px_16px_rgba(168,117,32,0.28)]"
                      : "border border-[#E8DFCE] bg-white text-[#2A2622] hover:border-[#C49A43] hover:text-[#A87520]"
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>

            {/* White & Gold Destination Info Card */}
            <div className="mt-7 rounded-2xl border border-[#E8DFCE] bg-white p-6 shadow-[0_14px_38px_rgba(25,25,25,0.06)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A87520]">
                    <MapPin className="h-3.5 w-3.5" />
                    {selected.region}
                  </p>
                  <h3 className="mt-1 font-serif text-[30px] font-semibold text-[#191919]">
                    {selected.name}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetViewRef.current = true;
                      setSelected(GLOBE_DESTINATIONS[0]);
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DFCE] bg-[#FAF8F2] text-[#191919] transition-colors hover:border-[#C49A43] hover:text-[#A87520] cursor-pointer"
                    aria-label="Reset globe view"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoRotate((v) => !v)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DFCE] bg-[#FAF8F2] text-[#191919] transition-colors hover:border-[#C49A43] hover:text-[#A87520] cursor-pointer"
                    aria-label={autoRotate ? "Pause rotation" : "Resume rotation"}
                  >
                    {autoRotate ? <Pause className="h-4 w-4" /> : <RotateCw className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/destinations/${selected.slug}`}
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-semibold"
                >
                  Explore {selected.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/destinations"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C49A43]/70 bg-white px-5 py-2.5 text-[12.5px] font-medium text-[#191919] transition-colors hover:border-[#A87520] hover:bg-[#FAF8F2] hover:text-[#A87520]"
                >
                  All Destinations
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right: Vintage Desktop Globe (Lower Half Brass Cradle + Pulsing Markers) */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div
              ref={mountRef}
              className="flex w-full max-w-[320px] sm:max-w-[510px] aspect-[1/1.06] items-center justify-center overflow-hidden"
              aria-label="Interactive 3D vintage desktop globe with lower half brass support"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
