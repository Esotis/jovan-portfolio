"use client";
import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useTheme } from "../../hooks/useTheme";
import Decor from "./Decor";
import Footer from "./Footer";
import Loader from "./Loader";
import Navbar from "./Navbar";
import OceanBackground from "./OceanBackground";

// Fitur framer-motion dimuat terpisah (code splitting)
const features = () => import("../../utils/motionFeatures").then((m) => m.default);

export default function AppShell({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme();
  return (
    <LazyMotion features={features}>
      <Loader />
      <OceanBackground />
      <Decor />
      <Navbar theme={theme} onToggle={toggle} />
      <main id="main">{children}</main>
      <Footer />
    </LazyMotion>
  );
}
