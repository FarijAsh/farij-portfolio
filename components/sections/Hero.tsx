export default function Hero() {
  return (
    <section className="flex min-h-screen items-center">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 pt-20 lg:grid-cols-2 lg:px-8">

        <div>
          <p className="mb-6 uppercase tracking-[0.35em] text-sm text-[#C8A96A]">
            IT Infrastructure • Network • GRC
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Farij
            <br />
            Ashidiqi
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-400">
            Building secure, reliable and well-governed IT systems
            through networking, infrastructure and governance.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-xl bg-[#C8A96A] px-6 py-3 font-semibold text-black hover:opacity-90">
              Download CV
            </button>

            <button className="rounded-xl border border-neutral-700 px-6 py-3 hover:border-[#C8A96A] hover:text-[#C8A96A]">
              View Projects
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex h-[430px] w-[330px] items-center justify-center rounded-3xl border border-neutral-700 bg-neutral-900 text-neutral-500">
            PHOTO
          </div>
        </div>

      </div>
    </section>
  );
}