import Image from "next/image";

interface Media {
  type: string;
  src: string;
  alt: string;
}

interface NumberedSectionProps {
  index: number;
  title: string;
  description: string;
  media: Media[];
}

export default function NumberedSection({
  index,
  title,
  description,
  media,
}: NumberedSectionProps) {
  const titleAtTop = index % 2 === 1;
  const imageLayout =
    media.length > 1
      ? [
          { top: "42%", left: "41%", rotate: "-5deg", width: "82%" },
          { top: "49%", left: "65%", rotate: "4deg", width: "75%" },
          { top: "56%", left: "47%", rotate: "-2deg", width: "72%" },
        ]
      : [{ top: "50%", left: "50%", rotate: "-3deg", width: "90%" }];

  return (
    <article className={`feature-panel feature-column feature-column-${index + 1}`}>
      <div className="feature-column-inner">
        <h3 className={`feature-column-title ${titleAtTop ? "at-top" : "at-bottom"}`}>
          {title}
        </h3>
        <p className={`feature-column-description ${titleAtTop ? "at-bottom" : "at-top"}`}>
          {description}
        </p>
        <div className="feature-column-media" aria-label={`${title} examples`}>
          {media.map((item, i) => (
            <div
              key={item.src}
              className={`feature-column-image feature-column-image-${i + 1}`}
              style={{
                top: imageLayout[i]?.top ?? "50%",
                left: imageLayout[i]?.left ?? "50%",
                rotate: imageLayout[i]?.rotate ?? "0deg",
                width: imageLayout[i]?.width ?? "64%",
                zIndex: [2, 3, 1][i] ?? 1,
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={420}
                height={420}
                sizes="(max-width: 767px) 76vw, (max-width: 1023px) 38vw, 18vw"
                className="h-auto w-full rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
