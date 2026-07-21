"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Contact } from "@/data/contact";

interface Props {
  contact: Contact;
}

export default function ContactCard({ contact }: Props) {
  return (
    <div
      className="
        group
        rounded-3xl
        border
        border-neutral-800
        bg-neutral-900/40
        p-8
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#C8A96A]/60
        hover:shadow-[0_25px_60px_rgba(200,169,106,0.15)]
      "
    >
      <div className="space-y-8">
        {/* Contact Info */}

        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-[#C8A96A]/10 p-3 text-[#C8A96A]">
            <Mail size={22} />
          </div>

          <div>
            <p className="text-sm text-neutral-500">Email</p>

            <a
              href={`mailto:${contact.email}`}
              className="transition hover:text-[#C8A96A]"
            >
              {contact.email}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-[#C8A96A]/10 p-3 text-[#C8A96A]">
            <Phone size={22} />
          </div>

          <div>
            <p className="text-sm text-neutral-500">Phone</p>

            <a
              href={`tel:${contact.phone.replace(/-/g, "")}`}
              className="transition hover:text-[#C8A96A]"
            >
              {contact.phone}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-[#C8A96A]/10 p-3 text-[#C8A96A]">
            <MapPin size={22} />
          </div>

          <div>
            <p className="text-sm text-neutral-500">Location</p>

            <p>{contact.location}</p>
          </div>
        </div>

        <div className="border-t border-neutral-800" />

        {/* Social */}

        <Link
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-neutral-800 p-4 transition hover:border-[#C8A96A]/50 hover:bg-[#C8A96A]/5"
        >
          <div className="flex items-center gap-4">
            <FaLinkedin size={22} className="text-[#C8A96A]" />

            <div>
              <p className="text-sm text-neutral-500">LinkedIn</p>

              <p>Connect with me</p>
            </div>
          </div>

          <ArrowUpRight className="text-neutral-500 transition group-hover:text-[#C8A96A]" />
        </Link>

        <Link
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-neutral-800 p-4 transition hover:border-[#C8A96A]/50 hover:bg-[#C8A96A]/5"
        >
          <div className="flex items-center gap-4">
            <FaGithub size={22} className="text-[#C8A96A]" />

            <div>
              <p className="text-sm text-neutral-500">GitHub</p>

              <p>View my repositories</p>
            </div>
          </div>

          <ArrowUpRight className="text-neutral-500 transition group-hover:text-[#C8A96A]" />
        </Link>

        <div className="border-t border-neutral-800 pt-2" />

        <Link
          href={contact.cv}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex
            items-center
            gap-3
            rounded-xl
            bg-[#C8A96A]
            px-6
            py-3
            font-semibold
            text-black
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_10px_35px_rgba(200,169,106,0.35)]
          "
        >
          <Download size={18} />
          Download CV
        </Link>
      </div>
    </div>
  );
}
