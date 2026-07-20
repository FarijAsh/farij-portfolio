import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, FileText, } from "lucide-react";
import { getCertificateBySlug } from "@/data/certificates";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CertificatePage({ params }: Props) {
  const { slug } = await params;

  const certificate = getCertificateBySlug(slug);

  if (!certificate) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-white">
        <h1 className="text-2xl font-bold">Certificate not found.</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        {/* Back */}
        <Link
          href="/#certifications"
          className="inline-flex items-center gap-2 text-neutral-400 transition hover:text-[#C8A96A]"
        >
          <ArrowLeft size={18} />
          Back to Certifications
        </Link>

        {/* Header */}
        <div className="mt-10">
          <span className="rounded-full border border-[#C8A96A]/30 bg-[#C8A96A]/10 px-4 py-1 text-sm font-medium text-[#C8A96A]">
            {certificate.issuer}
          </span>

          <h1 className="mt-6 text-4xl font-bold md:text-5xl">
            {certificate.title}
          </h1>

          <p className="mt-4 text-lg text-neutral-400">
            Issued in {certificate.year}
          </p>

          <p className="mt-6 max-w-4xl leading-8 text-neutral-400">
            {certificate.description}
          </p>
        </div>

        {/* Certificate */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-white/10">
          <Image
            src={certificate.image}
            alt={certificate.title}
            width={1600}
            height={1100}
            className="h-auto w-full object-contain"
            priority
          />
        </div>

        {/* Skills */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold">Skills Covered</h2>

          <div className="mt-8 flex flex-wrap gap-3">
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* PDF */}
        <section className="mt-20 border-t border-white/10 pt-10">
          <h2 className="text-3xl font-bold">
            Certificate Document
          </h2>

          <p className="mt-4 max-w-3xl text-neutral-400">
            View or download the official certificate document.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={certificate.pdf}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C8A96A] px-6 py-3 font-semibold text-black transition hover:opacity-90"
            >
              <FileText size={18} />
              Open Certificate
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}