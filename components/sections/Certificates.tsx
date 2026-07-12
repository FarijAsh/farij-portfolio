export default function Certificates() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="mb-10 text-4xl font-bold">Certificates</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-neutral-800 bg-neutral-900 p-8"
          >
            <h3 className="text-xl font-semibold">
              Certificate {item}
            </h3>

            <p className="mt-4 text-neutral-400">
              Certificate information will be added later.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}