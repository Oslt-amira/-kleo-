import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CrypticText from "./CrypticText";
gsap.registerPlugin(ScrollTrigger);

const tools = [
  {
    name: "Google Calendar",
    img: "/tools/google.png",
    x: "8%",
    y: "22%",
  },
  { name: "Notion", img: "/tools/notion.png", x: "28%", y: "12%" },
  { name: "Pinterest", img: "/tools/pinterest.png", x: "47%", y: "27%" },
  { name: "Figma", img: "/tools/figma.png", x: "69%", y: "18%" },
  { name: "Slack", img: "/tools/slack.png", x: "18%", y: "52%" },
  { name: "Spotify", img: "/tools/spotify.png", x: "38%", y: "63%" },
  { name: "Miro", img: "/tools/miro.png", x: "80%", y: "42%" },
];

const baseConnections: [number, number][] = [
  [0, 1],
  [0, 4],
  [1, 2],
  [1, 5],
  [2, 3],
  [2, 6],
  [3, 6],
  [4, 5],
  [5, 6],
];

export default function Integrations() {
  const containerRef = useRef<HTMLElement | null>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const field = fieldRef.current;
    const inner = innerRef.current;
    if (!container || !field || !inner) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const generatedLines = gsap.utils.toArray<SVGLineElement>(
      ".integration-generated",
      container,
    );
    const baseLines = gsap.utils.toArray<SVGLineElement>(
      ".integration-base",
      container,
    );
    const icons = gsap.utils.toArray<HTMLElement>(
      ".integration-icon",
      container,
    );
    const svg = container.querySelector<SVGSVGElement>("svg");
    if (!svg) return;

    const setConnection = (
      line: SVGLineElement,
      fromIndex: number,
      toIndex: number,
    ) => {
      const bounds = svg.getBoundingClientRect();
      const from = icons[fromIndex].getBoundingClientRect();
      const to = icons[toIndex].getBoundingClientRect();
      const fromX = from.left + from.width / 2 - bounds.left;
      const fromY = from.top + from.height / 2 - bounds.top;
      const toX = to.left + to.width / 2 - bounds.left;
      const toY = to.top + to.height / 2 - bounds.top;
      line.setAttribute("x1", `${(fromX / bounds.width) * 100}%`);
      line.setAttribute("y1", `${(fromY / bounds.height) * 100}%`);
      line.setAttribute("x2", `${(toX / bounds.width) * 100}%`);
      line.setAttribute("y2", `${(toY / bounds.height) * 100}%`);
    };

    const alignBaseConnections = () => {
      baseLines.forEach((line, index) => {
        const [from, to] = baseConnections[index];
        setConnection(line, from, to);
      });
    };
    alignBaseConnections();
    let activeTool = -1;
    let networkTimeline: gsap.core.Timeline | null = null;

    const connectTool = (toolIndex: number) => {
      if (toolIndex === activeTool) return;
      activeTool = toolIndex;
      networkTimeline?.kill();

      const targets = tools
        .map((tool, index) => index)
        .filter((index) => index !== toolIndex);

      if (prefersReducedMotion) {
        generatedLines.forEach((line, index) => {
          setConnection(line, toolIndex, targets[index]);
          line.setAttribute("opacity", "0.58");
        });
        return;
      }

      networkTimeline = gsap.timeline();
      networkTimeline
        .to(generatedLines, {
          opacity: 0,
          duration: 0.12,
          stagger: 0.012,
          ease: "power1.out",
        })
        .call(() => {
          generatedLines.forEach((line, index) => {
            setConnection(line, toolIndex, targets[index]);
            const length = line.getTotalLength();
            gsap.set(line, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
          });
        })
        .to(generatedLines, {
          strokeDashoffset: 0,
          opacity: 0.58,
          duration: 0.34,
          stagger: 0.025,
          ease: "power2.out",
        });
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      const icon = event.target.closest<HTMLElement>(".integration-icon");
      if (!icon || !field.contains(icon)) return;
      connectTool(Number(icon.dataset.toolIndex));
    };

    const resetGeneratedLines = () => {
      activeTool = -1;
      networkTimeline?.kill();
      if (prefersReducedMotion) {
        gsap.set(generatedLines, { opacity: 0 });
      } else {
        gsap.to(generatedLines, {
          opacity: 0,
          duration: 0.2,
          stagger: 0.015,
          overwrite: true,
        });
      }
    };

    field.addEventListener("pointerover", handlePointerOver);
    field.addEventListener("pointerleave", resetGeneratedLines);

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      if (window.matchMedia("(min-width: 1024px)").matches) {
      const heading = container.querySelector<HTMLElement>(
        ".integrations-heading",
      );
      const bounds = field.getBoundingClientRect();
      const runway = container.parentElement?.classList.contains("story-runway")
        ? container.parentElement
        : container;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top bottom",
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      timeline.eventCallback("onUpdate", alignBaseConnections);

      if (heading) {
        timeline.fromTo(
          heading,
          { x: -72, y: 36, scale: 0.94, autoAlpha: 0.2 },
          {
            x: 0,
            y: 0,
            scale: 1,
            autoAlpha: 1,
            ease: "none",
            duration: 0.48,
          },
          0,
        );
      }

      icons.forEach((icon, index) => {
        const tool = tools[index];
        const centerX = ((50 - Number.parseFloat(tool.x)) / 100) * bounds.width;
        const centerY =
          ((50 - Number.parseFloat(tool.y)) / 100) * bounds.height;

        timeline.fromTo(
          icon,
          {
            x: centerX,
            y: centerY,
            scale: 0.24,
            rotate: index % 2 === 0 ? -18 : 18,
            autoAlpha: 0,
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotate: 0,
            autoAlpha: 1,
            ease: "none",
            duration: 0.55,
          },
          0.12 + index * 0.045,
        );
      });

      baseLines.forEach((line, index) => {
        const length = line.getTotalLength();
        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 0.18,
        });
        timeline.to(
          line,
          { strokeDashoffset: 0, ease: "none", duration: 0.42 },
          0.16 + index * 0.035,
        );
      });
      }

    }, containerRef);

    return () => {
      field.removeEventListener("pointerover", handlePointerOver);
      field.removeEventListener("pointerleave", resetGeneratedLines);
      networkTimeline?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="integrations"
      className="story-scene relative flex flex-col overflow-x-clip px-5 pt-10 pb-10 text-stone-900 max-lg:isolate max-lg:overflow-hidden sm:px-8 sm:pt-12 sm:pb-12 lg:min-h-screen lg:pt-32 lg:pb-32"
    >
      <div className="relative z-20 mb-12 lg:mb-40">
        <h2 className="integrations-heading editorial-heading relative z-20 mb-0 text-[2rem] text-stone-800 dark:text-stone-200 sm:text-[3.25rem]">
          Your tools,
          <br />
          in one place.
        </h2>
      </div>

      {/* SVG + Tools */}
      <div
        ref={fieldRef}
        className="relative h-[28rem] w-full lg:absolute lg:top-64 lg:h-full lg:-translate-y-20"
      >
        {/* Background Connections */}
        <div
          ref={innerRef}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <svg
            className="absolute h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {baseConnections.map(([from, to]) => (
              <line
                key={`base-${from}-${to}`}
                x1={tools[from].x}
                y1={tools[from].y}
                x2={tools[to].x}
                y2={tools[to].y}
                stroke="#8b8176"
                strokeWidth="0.5"
                opacity="0.14"
                className="integration-connection integration-base"
              />
            ))}
            {Array.from({ length: tools.length - 1 }, (_, index) => (
              <line
                key={`generated-${index}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="0%"
                stroke="#75604e"
                strokeWidth="1"
                opacity="0"
                className="integration-connection integration-generated"
              />
            ))}
          </svg>
        </div>

        {/* Tool Icons */}
        {tools.map((tool, index) => (
          <div
            key={tool.name}
            data-tool-index={index}
            className="integration-icon glass-surface group absolute z-10 flex h-[min(12vw,3rem)] w-[min(12vw,3rem)] items-center justify-center rounded-2xl shadow-lg shadow-stone-900/10 transition-shadow duration-300 hover:shadow-xl sm:h-16 sm:w-16 lg:h-20 lg:w-20"
            style={{ left: tool.x, top: tool.y }}
          >
            <Image
              src={tool.img}
              alt={tool.name}
              fill
              sizes="(min-width: 1024px) 80px, (min-width: 640px) 64px, 48px"
              className="rounded-[inherit] object-cover p-2 opacity-90"
            />
            <span className="pointer-events-none absolute left-[105%] top-[102%] mb-2 w-max rounded-lg bg-stone-800 bg-opacity-5 px-2 py-1 text-xs text-stone-500 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 dark:bg-stone-200 dark:bg-opacity-5 dark:text-stone-600">
              {tool.name}
            </span>
          </div>
        ))}

        <CrypticText
          text="Connected tools"
          className="absolute right-[10%] top-16 z-20 text-[0.7rem] italic tracking-wide text-neutral-500"
          speed={80}
          revealDirection="start"
          sequential
          useOriginalCharsOnly={false}
        />

        <CrypticText
          text="One view of your digital life"
          className="absolute left-16 top-[40%] z-20 text-[0.7rem] italic text-neutral-500"
          speed={80}
          revealDirection="start"
          sequential
          useOriginalCharsOnly={false}
        />

        <CrypticText
          text="Structure meets creativity"
          className="right-25 absolute top-[60%] h-1/3 max-h-52 -translate-y-1/2 transform overflow-hidden text-wrap text-[0.7rem] italic tracking-wide text-neutral-500"
          style={{ writingMode: "vertical-lr", textOrientation: "upright" }}
          speed={80}
          revealDirection="start"
          sequential
          useOriginalCharsOnly={false}
        />
      </div>
    </section>
  );
}
