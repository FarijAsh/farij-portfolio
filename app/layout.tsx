import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Farij Ashidiqi",
  url: "https://farij-portfolio.vercel.app",
  image: "https://farij-portfolio.vercel.app/images/profile/Profile.png",
  jobTitle: "IT Infrastructure & Network Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Institut Teknologi dan Bisnis Swadharma",
  },
  sameAs: [
    "https://www.linkedin.com/in/farij-ashidiqi/",
    "https://github.com/FarijAsh",
  ],
};
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://farij-portfolio.vercel.app"),

  title: {
    default: "Farij Ashidiqi | IT Infrastructure & Network Engineer",
    template: "%s | Farij Ashidiqi",
  },

  description:
    "Portfolio of Farij Ashidiqi showcasing experience in IT Infrastructure, Networking, System Administration, Technical Support, and Cybersecurity labs.",

  keywords: [
    "Farij Ashidiqi",
    "IT Infrastructure",
    "Network Engineer",
    "System Administrator",
    "Technical Support",
    "Cisco",
    "MikroTik",
    "FortiGate",
    "Windows Server",
    "Networking",
    "Cybersecurity",
    "Portfolio",
  ],

  authors: [
    {
      name: "Farij Ashidiqi",
    },
  ],

  creator: "Farij Ashidiqi",

  openGraph: {
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Farij Ashidiqi Portfolio",
      },
    ],
    title: "Farij Ashidiqi | IT Infrastructure & Network Engineer",

    description:
      "Portfolio showcasing networking, infrastructure, Windows Server, MikroTik, Cisco, and cybersecurity projects.",

    url: "https://farij-portfolio.vercel.app",

    siteName: "Farij Portfolio",

    locale: "en_US",

    type: "website",
  },

  twitter: {
    images: ["/og-image.jpg"],
    card: "summary_large_image",

    title: "Farij Ashidiqi | IT Infrastructure & Network Engineer",

    description:
      "IT Infrastructure, Networking, Windows Server, MikroTik, Cisco and Cybersecurity Portfolio.",
  },

  robots: {
    index: true,
    follow: true,
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <GoogleAnalytics gaId="G-FN620V3ZNZ" />
      <body className="min-h-full flex flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
      </body>
    </html>
  );
}
