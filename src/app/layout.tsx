import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import AppShell from "../components/layout/AppShell";
import { profile } from "../data/content";
import "../styles/index.css";

// Font di-host sendiri, dipreload otomatis, dengan fallback berukuran serasi (tanpa layout shift)
const jakarta = localFont({ src: "../fonts/PlusJakartaSans-latin-wght.woff2", variable: "--font-jakarta", display: "swap", weight: "200 800" });

const SITE = "https://jovananggata.vercel.app";
const TITLE = "Jovan Kirsten Anggata | Full-Stack Web Developer";
const DESC = "Portfolio of Jovan Kirsten Anggata: Information Systems top graduate (GPA 3.93), full-stack web developer, AI automation builder and Genesys Cloud administrator.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESC, url: SITE, siteName: "Jovan Kirsten Anggata", type: "website", images: [{ url: "/img/profile.webp", width: 900, height: 1349 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/img/profile.webp"] },
  icons: { icon: "/favicon.png" },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#04202f" }, { media: "(prefers-color-scheme: light)", color: "#cdeff7" }] };

// Tema ditentukan sebelum paint agar tidak berkedip
const THEME = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";d.dataset.theme=t}catch(e){d.dataset.theme="dark"}try{var n=navigator,c=n.connection||{},q=location.search.match(/[?&]fx=(full|lite)/),m=q&&q[1];if(m==="lite"||(m!=="full"&&(c.saveData||n.deviceMemory<=4||n.hardwareConcurrency<=4)))d.dataset.lite="1";var seen=0;try{seen=sessionStorage.getItem("seen")}catch(e){}if(seen||d.dataset.lite||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.skip="1"}catch(e){}})()`;
const LD = { "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.role, url: SITE, email: `mailto:${profile.email}`, sameAs: [profile.linkedin, profile.github, profile.instagram], alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Stikubank" } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      </head>
      <body>
        <noscript><style>{".loader{display:none}"}</style></noscript>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
