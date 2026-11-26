"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import Image from "next/image";

const imageGroups = [
  [
    "/hero/graphic5.jpg",

    "/hero/kleoNote.png",
    "/hero/collage.png",

    "/hero/kleoRewind.png",

    "/hero/musicSet.jpg",
  ],
  [
    "/hero/ticketwhite.png",
    "/hero/working.jpg",
    "/hero/gallery.jpg",
    "/hero/photoshoot.jpg",
    "/hero/rest.jpg",
  ],
  [
    "/hero/work.jpg",
    "/hero/blue.jpg",
    "/hero/beigeInspo.jpg",
    "/hero/photos.jpg",
  ],
];

const positions = [
  [
    { left: "68%", top: "60%" }, // graphic5.png (bottom-right, de-emphasized)
    { left: "20%", top: "25%" }, // kleoNote.png (upper-left, conversational anchor)
    { left: "70%", top: "20%" }, // collage.png (top-right)
    { left: "45%", top: "75%" }, // kleoRewind.png (lower-mid, non-dominant)
    { left: "5%", top: "70%" }, // musicSet.jpg (bottom-left edge)
  ],
  [
    { left: "3%", top: "10%" }, // ticketwhite.png (very top-left)
    { left: "80%", top: "5%" }, // working.jpg (sharp right, above fold)
    { left: "25%", top: "65%" }, // gallery.jpg (bottom-left quadrant)
    { left: "58%", top: "40%" }, // photoshoot.jpg (slightly off-center, non-blocking)
    { left: "90%", top: "45%" }, // rest.jpg (far right anchor)
  ],
  [
    { left: "45%", top: "12%" }, // work.jpg (near top-center, but slightly off)
    { left: "32%", top: "30%" }, // blue.jpg (mid-left, fills tension)
    { left: "2%", top: "48%" }, // beigeInspo.jpg (fills right center)
    { left: "65%", top: "10%" }, // photos.jpg (fills right center)
  ],
];

const diveOrder = [
  [2, 3, 2, 3, 1],
  [1, 1, 2, 3, 1],
  [3, 2, 1, 1],
];

export default function DepthFloatingGallery() {
  const planeRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  useEffect(() => {
    const parallax = planeRefs.map((ref, index) => {
      if (!ref.current) return null;
      const layer = ref.current.querySelector<HTMLElement>(".hero-parallax-layer");
      if (!layer) return null;
      const depth = [78, 52, 32][index];

      return {
        x: gsap.quickTo(layer, "x", { duration: 0.65, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 0.65, ease: "power3.out" }),
        depth,
      };
    });

    const handleMouseMove = (e: PointerEvent) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      parallax.forEach((layer) => {
        if (!layer) return;
        layer.x(x * layer.depth);
        layer.y(y * layer.depth);
      });
    };

    const resetParallax = () => {
      parallax.forEach((layer) => {
        if (!layer) return;
        layer.x(0);
        layer.y(0);
      });
    };

    window.addEventListener("pointermove", handleMouseMove);
    window.addEventListener("blur", resetParallax);

    return () => {
      window.removeEventListener("pointermove", handleMouseMove);
      window.removeEventListener("blur", resetParallax);
      planeRefs.forEach((ref) => {
        const layer = ref.current?.querySelector<HTMLElement>(".hero-parallax-layer");
        if (layer) gsap.killTweensOf(layer);
      });
    };
  }, []);

  return (
    <div aria-hidden="true" className="floating-gallery pointer-events-none absolute inset-0 w-full overflow-hidden bg-transparent">
      {imageGroups.map((group, planeIndex) => (
        <div
          key={planeIndex}
          ref={planeRefs[planeIndex]}
          className="hero-orbit-plane absolute inset-0"
          style={{
            zIndex: 10 - planeIndex,
          }}
        >
          <div className="hero-parallax-layer absolute inset-0">
            {group.map((img, imgIndex) => (
              <Image
                key={imgIndex}
                src={img}
                width={160 - planeIndex * 20}
                height={120 - planeIndex * 10}
                alt=""
                data-hero-fragment
                data-hero-depth={planeIndex}
                data-dive-order={diveOrder[planeIndex][imgIndex]}
                className="hero-fragment absolute h-auto w-auto rounded-md shadow-none"
                style={{
                  left: positions[planeIndex][imgIndex].left,
                  top: positions[planeIndex][imgIndex].top,
                  rotate: `${((imgIndex + planeIndex) % 2 === 0 ? -1 : 1) * (1.2 + imgIndex * 0.35)}deg`,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
