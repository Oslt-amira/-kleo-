export default function ManifestoSectionAlt() {
  return (
    <div className="manifesto-overlay pointer-events-none absolute inset-0 z-50 px-6 py-10 text-white sm:px-10 sm:py-14">
      <div className="relative mx-auto flex h-full w-full max-w-screen-lg flex-col items-center justify-center gap-[clamp(2rem,7vh,5.5rem)] text-center">
        <div className="manifesto-title opacity-0">
          <h2 className="editorial-heading text-3xl text-white/85 sm:text-4xl md:text-[2.75rem]">
            Manifesto
          </h2>
        </div>

        <div className="manifesto-copy manifesto-lead w-full max-w-3xl opacity-0">
          <p className="editorial-heading text-[1.45rem] leading-[1.16] text-white sm:text-[1.8rem] md:text-[2.15rem]">
            A day is more than the hours you set aside.
          </p>
        </div>

        <div className="manifesto-copy manifesto-body w-full max-w-xl opacity-0">
          <p className="editorial-copy text-sm leading-[1.8] text-white/90 sm:text-base md:text-lg">
            The photograph from the walk home. A voice note you saved. The
            small thought you nearly lost. Keep the pieces beside your plans,
            where they can be found again.
          </p>
        </div>

        <div className="manifesto-copy manifesto-close manifesto-bottom-card w-full max-w-lg rounded-[1.5rem] px-6 py-5 opacity-0 sm:px-8 sm:py-6">
          <p className="editorial-heading text-base leading-snug text-white sm:text-lg">
            A calendar for the day you actually lived.
          </p>
        </div>
      </div>
    </div>
  );
}
