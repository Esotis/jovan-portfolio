"use client";
import dynamic from "next/dynamic";
import { usePauseOffscreen } from "../hooks/usePauseOffscreen";
import About from "../sections/About";
import Hero from "../sections/Hero";

// Section di bawah layar pertama: HTML tetap dari server (SEO), tetapi JS dan hidrasinya terpisah
const Experience = dynamic(() => import("../sections/Experience"));
const Projects = dynamic(() => import("../sections/Projects"));
const Skills = dynamic(() => import("../sections/Skills"));
const Services = dynamic(() => import("../sections/Services"));
const Achievements = dynamic(() => import("../sections/Achievements"));
const Contact = dynamic(() => import("../sections/Contact"));

export default function HomeView() {
  usePauseOffscreen();
  return (<><Hero /><About /><Experience /><Projects /><Skills /><Services /><Achievements /><Contact /></>);
}
