import CrypticText from "./CrypticText";

export default function ManifestoSectionAlt() {
  return (
    <div className="manifesto-overlay pointer-events-none absolute inset-0 z-50 px-6 text-white sm:px-10 lg:px-16">
      <div className="manifesto-editorial mx-auto grid h-full w-full max-w-screen-xl grid-cols-12 grid-rows-[auto_minmax(0,1fr)_auto] gap-x-6 py-[8svh]">
        <header className="manifesto-title pointer-events-none absolute inset-0 z-10 opacity-0">
          <h2 className="absolute left-6 top-[24%] sm:left-10 lg:left-16">
            <CrypticText
              text="Manifesto"
              className="text-xs italic tracking-wide text-white/55"
              speed={80}
              startEvent="manifesto-caption-reveal"
              style={{ writingMode: "vertical-lr", textOrientation: "upright" }}
            />
          </h2>
          <CrypticText
            text="A calendar that keeps more"
            className="absolute right-6 top-[18%] text-xs italic tracking-wide text-white/75 sm:right-10 lg:right-16"
            speed={80}
            startEvent="manifesto-caption-reveal"
            style={{ writingMode: "vertical-lr", textOrientation: "upright" }}
          />
        </header>

        <div className="manifesto-copy manifesto-lead col-span-10 col-start-2 row-start-2 flex items-center opacity-0">
          <p className="editorial-heading manifesto-headline max-w-5xl text-white">
            The day,
            <br />
            <em>in full.</em>
          </p>
        </div>

        <div className="manifesto-copy manifesto-body col-span-5 col-start-2 row-start-3 self-end opacity-0">
          <p className="editorial-copy max-w-md text-sm leading-[1.8] text-white/85 sm:text-base">
            Plans beside photographs, voice notes, and passing thoughts. One
            place for the day as it happened.
          </p>
        </div>

        <div className="manifesto-copy manifesto-close col-span-4 col-start-8 row-start-3 self-end justify-self-end opacity-0">
          <p className="manifesto-index-label text-right">
            PLANS&nbsp;&nbsp;·&nbsp;&nbsp;NOTES&nbsp;&nbsp;·&nbsp;&nbsp;IMAGES&nbsp;&nbsp;·&nbsp;&nbsp;SOUND
          </p>
        </div>
      </div>
    </div>
  );
}
