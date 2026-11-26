"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";
import AnimatedBlock from "./AnimatedBlock";
import FloatingGallery from "./FloatingGallery";
import ManifestoSectionAlt from "./ManifestoSectionAlt";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function Hero() {
  const journeyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const world = journey.querySelector<HTMLElement>(".hero-world");
      const portal = journey.querySelector<HTMLElement>(".hero-vortex");
      const logo = journey.querySelector<HTMLElement>(".hero-logo");
      const tagline = journey.querySelector<HTMLElement>(".hero-tagline");
      const outro = journey.querySelector<HTMLElement>(".hero-outro");
      const outroTitle = journey.querySelector<HTMLElement>(".hero-outro-title");
      const outroSupportCopy = journey.querySelector<HTMLElement>(".hero-outro-support-copy");
      const videoFrame = journey.querySelector<HTMLElement>(".hero-story-video");
      const videoDepth = journey.querySelector<HTMLElement>(".hero-story-video-depth");
      const storyVideo = videoFrame?.querySelector<HTMLVideoElement>("video");
      const videoScrim = journey.querySelector<HTMLElement>(".manifesto-video-scrim");
      const manifestoPanel = journey.querySelector<HTMLElement>(".manifesto-overlay");
      const manifestoTitle = manifestoPanel?.querySelector<HTMLElement>(".manifesto-title");
      const manifestoClose = manifestoPanel?.querySelector<HTMLElement>(".manifesto-close");
      const planes = gsap.utils.toArray<HTMLElement>(".hero-orbit-plane", journey);
      const fragments = gsap.utils.toArray<HTMLImageElement>(".hero-fragment", journey);

      if (!world || !portal || !logo || !tagline || !outro || !videoFrame || !storyVideo || !manifestoPanel) return;

      const mediaPill = journey.querySelector<HTMLElement>(".hero-outro-media-pill");
      const magneticSplits = [outroTitle, outroSupportCopy]
        .filter((node): node is HTMLElement => Boolean(node))
        .map((node) => {
          const split = new SplitText(node, {
            type: "words,chars",
            wordsClass: "hero-outro-word",
            charsClass: "hero-outro-char",
          });
          return {
            split,
            words: split.words,
            wordOrigins: split.words.map((word) => {
              const rect = word.getBoundingClientRect();
              return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
            }),
            charOrigins: split.chars.map((char) => {
              const rect = char.getBoundingClientRect();
              return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
            }),
            wordSetters: split.words.map((word) => ({
              x: gsap.quickTo(word, "x", { duration: 0.42, ease: "power3.out" }),
              y: gsap.quickTo(word, "y", { duration: 0.42, ease: "power3.out" }),
              rotation: gsap.quickTo(word, "rotation", { duration: 0.5, ease: "power3.out" }),
              scaleX: gsap.quickTo(word, "scaleX", { duration: 0.48, ease: "power3.out" }),
              scaleY: gsap.quickTo(word, "scaleY", { duration: 0.48, ease: "power3.out" }),
              z: gsap.quickTo(word, "z", { duration: 0.48, ease: "power3.out" }),
            })),
            charSetters: split.chars.map((char) => ({
              x: gsap.quickTo(char, "x", { duration: 0.22, ease: "power3.out" }),
              y: gsap.quickTo(char, "y", { duration: 0.22, ease: "power3.out" }),
              rotation: gsap.quickTo(char, "rotation", { duration: 0.28, ease: "power3.out" }),
              scaleX: gsap.quickTo(char, "scaleX", { duration: 0.3, ease: "power3.out" }),
              scaleY: gsap.quickTo(char, "scaleY", { duration: 0.3, ease: "power3.out" }),
            })),
          };
        });

      const pillSetters = mediaPill
        ? {
          x: gsap.quickTo(mediaPill, "x", { duration: 0.34, ease: "power3.out" }),
          y: gsap.quickTo(mediaPill, "y", { duration: 0.34, ease: "power3.out" }),
          }
        : undefined;
      const pillRect = mediaPill?.getBoundingClientRect();
      const pillOrigin = pillRect
        ? { x: pillRect.left + pillRect.width / 2, y: pillRect.top + pillRect.height / 2 }
        : undefined;

      const manifestoLead = manifestoPanel.querySelector<HTMLElement>(".manifesto-lead p");
      const manifestoLeadSplit = manifestoLead
        ? new SplitText(manifestoLead, { type: "lines", linesClass: "manifesto-line" })
        : undefined;
      const manifestoTextNodes = gsap.utils.toArray<HTMLElement>(
        ".manifesto-body p, .manifesto-close p",
        manifestoPanel,
      );
      const manifestoParts = gsap.utils.toArray<HTMLElement>(
        ".manifesto-title, .manifesto-copy",
        manifestoPanel,
      );

      gsap.set(world, { transformPerspective: 1400, transformStyle: "preserve-3d" });
      planes.forEach((plane, index) => gsap.set(plane, { z: [180, 0, -260][index] ?? -260 }));
      fragments.forEach((fragment, index) => {
        const depth = Number(fragment.dataset.heroDepth ?? index % 3);
        gsap.set(fragment, { z: [100, -80, -220][depth] ?? -80, transformPerspective: 1500 });
      });
      const imageIntro = gsap.timeline();
      [2, 1, 0].forEach((depth, layerIndex) => {
        const layer = fragments.filter((fragment) => Number(fragment.dataset.heroDepth) === depth);
        if (!layer.length) return;
        imageIntro.fromTo(layer,
          { autoAlpha: 0, scale: 0.94 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.62,
            stagger: 0.035,
            ease: "power2.out",
            clearProps: "filter",
          },
          layerIndex * 0.14,
        );
      });
      gsap.set(portal, {
        autoAlpha: 0,
        scale: 0.08,
        rotateX: 10,
        rotateY: -8,
        filter: "blur(16px)",
        transformPerspective: 1200,
      });
      gsap.set(outro, { autoAlpha: 0, y: 48, scale: 0.96 });
      gsap.set(videoFrame, {
        autoAlpha: 0,
        scale: 0.72,
        y: 0,
        transformOrigin: "50% 50%",
        transformPerspective: 900,
        filter: "blur(8px)",
      });
      gsap.set(storyVideo, { scale: 1.18, transformOrigin: "50% 50%", transformPerspective: 900 });
      gsap.set(manifestoPanel, { autoAlpha: 0 });
      gsap.set(manifestoParts, { autoAlpha: 1, y: 0 });
      gsap.set([manifestoTitle, manifestoClose], { autoAlpha: 0, y: 24 });
      if (manifestoLeadSplit) {
        gsap.set(manifestoLeadSplit.lines, {
          autoAlpha: 0,
          yPercent: 115,
          rotateX: -16,
          transformOrigin: "50% 100%",
          willChange: "transform, opacity",
        });
      }
      gsap.set(manifestoTextNodes, { autoAlpha: 0, y: 14 });
      if (videoScrim) gsap.set(videoScrim, { autoAlpha: 0 });

      const coverScale = () =>
        Math.hypot(window.innerWidth, window.innerHeight) / Math.max(1, portal.offsetWidth * 0.72) + 0.3;
      const videoCoverScale = () =>
        Math.max(window.innerWidth / Math.max(1, videoFrame.offsetWidth), window.innerHeight / Math.max(1, videoFrame.offsetHeight));

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: journey,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onLeaveBack: () => {
            gsap.set([...planes, ...fragments], { autoAlpha: 1 });
          },
        },
      });

      timeline.to(world, {
        scale: 1.16,
        z: 46,
        duration: 0.32,
        ease: "none",
      }, 0);
      timeline.to(logo, { scale: 1.32, y: -8, autoAlpha: 0, duration: 0.11, ease: "none" }, 0.06);
      timeline.to(tagline, { y: -30, autoAlpha: 0, duration: 0.12, ease: "none" }, 0.1);
      planes.forEach((plane, index) => {
        timeline.to(plane, {
          scale: [1.1, 1.05, 1.02][index] ?? 1,
          z: [300, -30, -340][index] ?? -340,
          duration: 0.34,
          ease: "none",
        }, 0.06 + index * 0.035);
        timeline.to(plane, {
          scale: [1.42, 1.34, 1.28][index] ?? 1.28,
          z: [520, 20, -660][index] ?? -660,
          duration: 0.38,
          ease: "none",
        }, 0.38 + index * 0.045);
        timeline.to(plane, {
          scale: [1.95, 1.82, 1.72][index] ?? 1.72,
          z: [860, 260, -1080][index] ?? -1080,
          autoAlpha: 0,
          duration: 0.32,
          ease: "none",
        }, 0.74 + index * 0.025);
      });
      fragments.forEach((fragment, index) => {
        const left = Number.parseFloat(fragment.style.left || "50");
        const top = Number.parseFloat(fragment.style.top || "50");
        const order = Number(fragment.dataset.diveOrder ?? 2);
        const phase = ({ 1: 0.1, 2: 0.4, 3: 0.69 } as Record<number, number>)[order] ?? 0.4;
        const distance = ({ 1: 1.7, 2: 2.15, 3: 2.65 } as Record<number, number>)[order] ?? 2.15;
        const depthZ = ({ 1: 280, 2: 500, 3: 760 } as Record<number, number>)[order] ?? 500;
        const exitTime = ({ 1: 0.26, 2: 0.28, 3: 0.3 } as Record<number, number>)[order] ?? 0.28;
        timeline.to(fragment, {
          x: () => (left / 100 - 0.5) * window.innerWidth * distance,
          y: () => (top / 100 - 0.5) * window.innerHeight * distance,
          z: depthZ,
          scale: ({ 1: 2.05, 2: 2.45, 3: 2.8 } as Record<number, number>)[order] ?? 2.45,
          autoAlpha: 0,
          duration: exitTime,
          ease: "power2.in",
        }, phase + (index % 4) * 0.022);
      });

      timeline.to(world, {
        scale: 1.62,
        z: 120,
        duration: 0.32,
        ease: "none",
      }, 0.34);
      timeline.to(world, {
        scale: 2.35,
        z: 260,
        duration: 0.28,
        ease: "none",
      }, 0.62);
      timeline.to(world, {
        scale: 2.85,
        z: 420,
        autoAlpha: 0,
        filter: "blur(12px)",
        duration: 0.2,
        ease: "none",
      }, 0.82);

      timeline.to(portal, {
        scale: 1.65,
        rotateX: 0,
        rotateY: 0,
        autoAlpha: 0.34,
        filter: "blur(9px)",
        duration: 0.3,
        ease: "none",
      }, 0.12);
      timeline.to(portal, {
        scale: 2.75,
        autoAlpha: 0.48,
        filter: "blur(5px)",
        duration: 0.28,
        ease: "none",
      }, 0.4);
      timeline.to(portal, {
        scale: () => coverScale() * 0.88,
        autoAlpha: 0.3,
        filter: "blur(7px)",
        duration: 0.28,
        ease: "none",
      }, 0.68);
      timeline.to(portal, {
        autoAlpha: 0,
        scale: () => coverScale() * 1.12,
        filter: "blur(20px)",
        duration: 0.18,
        ease: "none",
      }, 0.86);
      timeline.to(outro, { autoAlpha: 1, y: 0, scale: 1, duration: 0.18, ease: "none" }, 0.78);

      timeline.to(videoFrame, { autoAlpha: 1, scale: 1, filter: "blur(1px)", duration: 0.12, ease: "none" }, 0.86);
      timeline.to(videoFrame, { y: () => -window.innerHeight * 0.56, duration: 0.36, ease: "none" }, 0.94);
      timeline.to(outro, { autoAlpha: 0, duration: 0.12, ease: "none" }, 1.3);
      timeline.to(videoFrame, {
        scale: () => videoCoverScale(),
        y: () => -window.innerHeight * 0.39,
        filter: "blur(0px)",
        borderRadius: "0.15rem",
        duration: 0.18,
        ease: "none",
      }, 1.3);
      timeline.to(storyVideo, {
        scale: 1.38,
        xPercent: 6,
        yPercent: -12,
        rotateY: -3,
        rotateX: 1.5,
        filter: "blur(4px) brightness(0.62) saturate(0.82)",
        duration: 0.56,
        ease: "none",
      }, 0.92);
      if (videoScrim) timeline.to(videoScrim, { autoAlpha: 0.2, duration: 0.18, ease: "none" }, 1.3);

      timeline.to(manifestoPanel, { autoAlpha: 1, duration: 0.08, ease: "none" }, 1.46);
      if (manifestoTitle) timeline.to(manifestoTitle, {
        autoAlpha: 1,
        y: 0,
        duration: 0.2,
        ease: "power2.out",
        onStart: () => { window.dispatchEvent(new Event("manifesto-caption-reveal")); },
      }, 1.5);
      if (manifestoLeadSplit) {
        timeline.to(manifestoLeadSplit.lines, {
          autoAlpha: 1,
          yPercent: 0,
          rotateX: 0,
          duration: 0.62,
          stagger: 0.14,
          ease: "power3.out",
        }, 1.68);
      }
      const revealAt = [2.08, 2.36];
      manifestoTextNodes.forEach((node, index) => {
        timeline.to(node, {
          autoAlpha: 1,
          y: 0,
          duration: 0.32,
          ease: "power2.out",
        }, revealAt[index]);
      });
      if (manifestoClose) timeline.to(manifestoClose, { autoAlpha: 1, y: 0, duration: 0.24, ease: "power2.out" }, 2.36);

      let fieldActive = false;
      const resetField = () => {
        magneticSplits.forEach(({ wordSetters, charSetters }) => {
          wordSetters.forEach((setter) => {
            setter.x(0); setter.y(0); setter.rotation(0); setter.scaleX(1); setter.scaleY(1); setter.z(0);
          });
          charSetters.forEach((setter) => {
            setter.x(0); setter.y(0); setter.rotation(0); setter.scaleX(1); setter.scaleY(1);
          });
        });
        pillSetters?.x(0);
        pillSetters?.y(0);
        fieldActive = false;
      };
      const fieldAt = (origin: { x: number; y: number }, rect: DOMRect, alpha: number) => {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = origin.x - centerX;
        const dy = origin.y - centerY;
        // Use the rendered frame's own bounds so the force field tracks the
        // visible video at every breakpoint and during its scroll transition.
        // Give the media a generous clear zone. The field extends beyond the
        // frame so the headline and supporting words flow around its edges.
        const reachX = Math.max(1, rect.width * 1.05);
        const reachY = Math.max(1, rect.height * 1.25);
        const px = dx / reachX;
        const py = dy / reachY;
        const radius = Math.hypot(px, py);
        const nx = radius ? px / radius : 0;
        const ny = radius ? py / radius : 0;
        const proximity = gsap.utils.clamp(0, 1, 1 - radius);
        const smooth = proximity * proximity * (3 - 2 * proximity);
        const repulsion = smooth * 112 * alpha;
        const swirl = smooth * 3.5 * alpha;
        const pushX = nx * repulsion - ny * swirl;
        const pushY = ny * repulsion + nx * swirl;
        return {
          x: pushX,
          y: pushY,
          rotation: gsap.utils.clamp(-8, 8, (nx - ny) * 8 * smooth * alpha),
          scaleX: 1 + 0.11 * Math.abs(nx) * smooth * alpha,
          scaleY: 1 + 0.09 * Math.abs(ny) * smooth * alpha,
          z: 24 * smooth * alpha,
          nx,
          ny,
          repulsion,
          edge: gsap.utils.clamp(0, 1, 1 - Math.abs(radius - 0.32) / 0.42),
        };
      };
      const updateMagneticField = () => {
        const textAlpha = Number(gsap.getProperty(outro, "opacity"));
        const videoAlpha = Number(gsap.getProperty(videoFrame, "opacity"));
        if (textAlpha < 0.04 || videoAlpha < 0.04) {
          if (fieldActive) resetField();
          return;
        }
        fieldActive = true;
        const rect = videoFrame.getBoundingClientRect();

        if (pillSetters && pillOrigin) {
          const force = fieldAt(pillOrigin, rect, textAlpha * videoAlpha);
          pillSetters.x(force.x);
          pillSetters.y(force.y);
        }

        magneticSplits.forEach(({ wordOrigins, charOrigins, wordSetters, charSetters }) => {
          wordOrigins.forEach((origin, index) => {
            const force = fieldAt(origin, rect, textAlpha * videoAlpha);
            wordSetters[index].x(force.x);
            wordSetters[index].y(force.y);
            wordSetters[index].rotation(force.rotation);
            wordSetters[index].scaleX(force.scaleX);
            wordSetters[index].scaleY(force.scaleY);
            wordSetters[index].z(force.z);
          });
          charOrigins.forEach((origin, index) => {
            const force = fieldAt(origin, rect, textAlpha * videoAlpha);
            charSetters[index].x(force.x * 0.4 + force.nx * force.repulsion * 0.72);
            charSetters[index].y(force.y * 0.4 + force.ny * force.repulsion * 0.72);
            charSetters[index].rotation(force.rotation * 0.5);
            charSetters[index].scaleX(1 + (force.scaleX - 1) * 0.45 + force.edge * 0.045);
            charSetters[index].scaleY(1 + (force.scaleY - 1) * 0.45 - force.edge * 0.025);
          });
        });
      };
      timeline.eventCallback("onUpdate", updateMagneticField);
      updateMagneticField();

      let pointerTweens: Array<(value: number) => gsap.core.Tween> = [];
      const handlePointerMove = (event: PointerEvent) => {
        if (!videoDepth) return;
        const rect = videoFrame.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
          pointerTweens.forEach((tween) => tween(0));
          return;
        }
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        const touchScale = event.pointerType === "touch" ? 0.45 : 1;
        pointerTweens[0]?.(x * 18 * touchScale);
        pointerTweens[1]?.(y * 14 * touchScale);
        pointerTweens[2]?.(-y * 8 * touchScale);
        pointerTweens[3]?.(x * 10 * touchScale);
      };
      const resetPointer = () => pointerTweens.forEach((tween) => tween(0));
      if (videoDepth) {
        gsap.set(videoDepth, { transformPerspective: 900, transformStyle: "preserve-3d", transformOrigin: "50% 50%" });
        pointerTweens = [
          gsap.quickTo(videoDepth, "x", { duration: 0.4, ease: "power3.out" }),
          gsap.quickTo(videoDepth, "y", { duration: 0.4, ease: "power3.out" }),
          gsap.quickTo(videoDepth, "rotationX", { duration: 0.4, ease: "power3.out" }),
          gsap.quickTo(videoDepth, "rotationY", { duration: 0.4, ease: "power3.out" }),
        ];
        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerleave", resetPointer);
      }

      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", resetPointer);
        timeline.scrollTrigger?.kill();
        magneticSplits.forEach(({ split, words }) => {
          gsap.killTweensOf(words);
          split.revert();
        });
        manifestoLeadSplit?.revert();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={journeyRef} id="manifesto" className="hero-journey relative h-[370svh]" aria-label="Kleo manifesto">
      <div className="hero-stage sticky top-0 h-[100svh] overflow-hidden">
        <div className="hero-world absolute inset-0">
          <FloatingGallery />
          <div className="hero-brand absolute inset-0 z-20 flex flex-col items-center justify-center pb-10">
            <div className="hero-logo ml-4 w-[55vw] max-w-xs sm:w-[35vw] lg:w-[19vw]">
              <Image src="/kleoTextLogo.svg" alt="Kleo" width={120} height={80} className="h-auto w-full opacity-90 dark:invert" unoptimized />
            </div>
            <div className="hero-tagline relative mx-auto -mt-8 flex max-w-xl flex-col items-center gap-3 px-5 text-center text-stone-800 dark:text-stone-300 sm:-mt-10">
              <p className="font-serif text-lg tracking-[0.01em] opacity-90 sm:text-xl">Productivity as a creative archive.</p>
            </div>
          </div>
        </div>
        <div className="hero-vortex pointer-events-none absolute left-1/2 top-1/2 z-20 aspect-square w-[min(48vw,11rem)] rounded-full" />
        <AnimatedBlock />
        <div className="manifesto-video-scrim pointer-events-none absolute inset-0 z-[45] bg-stone-950/45 opacity-0 backdrop-blur-[2px]" />
        <ManifestoSectionAlt />
      </div>
    </section>
  );
}
