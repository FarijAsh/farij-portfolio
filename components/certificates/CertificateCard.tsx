"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Award,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

import { Certificate } from "@/data/certificates";

interface Props {
  certificate: Certificate;
}

export default function CertificateCard({
  certificate,
}: Props) {
  return (
    <Link
    href={`/certificates/${certificate.slug}`}
    className="block"
  >
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-neutral-800
        bg-neutral-900/40
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#C8A96A]/60
        hover:shadow-[0_25px_60px_rgba(200,169,106,0.15)]
      "
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={certificate.image}
          alt={certificate.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      <div className="space-y-5 p-7">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8A96A]/10 text-[#C8A96A]">
            <Award size={28} />
          </div>

          <ArrowUpRight className="h-5 w-5 text-neutral-500 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#C8A96A]" />
        </div>

        <h3 className="text-2xl font-bold transition-colors duration-300 group-hover:text-[#C8A96A]">
          {certificate.title}
        </h3>

        <p className="text-neutral-400">
          {certificate.issuer}
        </p>

        <div className="flex items-center gap-2 text-[#C8A96A]">
          <Calendar size={18} />
          <span>{certificate.year}</span>
        </div>

        {"description" in certificate && (
          <>
            <div className="border-t border-neutral-800" />

            <p className="leading-7 text-neutral-400">
              {certificate.description}
            </p>
          </>
        )}
      </div>
    </motion.article>
    </Link>
  );
}