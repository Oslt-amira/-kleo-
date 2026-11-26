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

export default function DepthFloatingGallery() {
  const planeRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  useEffect(() => {
    const parallax = planeRefs.map((ref, index) => {
      if (!ref.current) return null;
      gsap.set(ref.current, { "--pointer-x": "0px", "--pointer-y": "0px" });
      const depth = [38, 26, 16][index];

      return {
        x: gsap.quickTo(ref.current, "--pointer-x", {
          duration: 0.46,
          ease: "power3.out",
        }),
        y: gsap.quickTo(ref.current, "--pointer-y", {
          duration: 0.46,
          ease: "power3.out",
        }),
        depth,
      };
    });

    const handleMouseMove = (event: MouseEvent) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;

      parallax.forEach((layer) => {
        layer?.x(x * layer.depth);
        layer?.y(y * layer.depth);
      });
    };

    const resetParallax = () => {
      parallax.forEach((layer) => {
        layer?.x(0);
        layer?.y(0);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("blur", resetParallax);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("blur", resetParallax);
      planeRefs.forEach((ref) => ref.current && gsap.killTweensOf(ref.current));
    };
  }, []);

  return (
    <div aria-hidden="true" className="floating-gallery pointer-events-none absolute inset-0 w-full overflow-hidden bg-transparent">
      {imageGroups.map((group, planeIndex) => (
        <div
          key={planeIndex}
          ref={planeRefs[planeIndex]}
          className="hero-pointer-plane absolute inset-0"
        >
          <div
            className="hero-orbit-plane absolute inset-0"
            style={{
              zIndex: 10 - planeIndex,
              filter: `brightness(${1 - planeIndex * 0.2}) blur(${planeIndex * 1.2}px)`,
            }}
          >
            {group.map((img, imgIndex) => {
              const position = positions[planeIndex][imgIndex];
              const left = Number.parseFloat(position.left);
              const top = Number.parseFloat(position.top);
              const radius = Math.max(Math.abs(left - 50), Math.abs(top - 50));
              const diveOrder = radius >= 38 ? 1 : radius >= 24 ? 2 : 3;

              return (
                <Image
                  key={imgIndex}
                  src={img}
                  width={160 - planeIndex * 20}
                  height={120 - planeIndex * 10}
                  alt=""
                  data-hero-fragment
                  data-hero-depth={planeIndex}
                  data-dive-order={diveOrder}
                  className="hero-fragment absolute h-auto w-auto rounded-md shadow-none"
                  style={{ left: position.left, top: position.top }}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
