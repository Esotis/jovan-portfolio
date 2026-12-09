import type { IconType } from "react-icons";
import * as si from "react-icons/si";
import { FaAws, FaChartBar, FaCode, FaCss3, FaHeadset, FaPalette, FaProjectDiagram, FaServer } from "react-icons/fa";

// nama teknologi (huruf kecil) -> [ikon, warna brand]
const MAP: Record<string, [IconType, string]> = {
  "react": [si.SiReact, "#61dafb"], "react.js": [si.SiReact, "#61dafb"], "next.js": [si.SiNextdotjs, "#8b95a5"],
  "redux": [si.SiRedux, "#764abc"], "typescript": [si.SiTypescript, "#3178c6"], "tailwind css": [si.SiTailwindcss, "#38bdf8"],
  "node.js": [si.SiNodedotjs, "#68a063"], "express": [si.SiExpress, "#8b95a5"], "express.js": [si.SiExpress, "#8b95a5"],
  "mysql": [si.SiMysql, "#4479a1"], "mongodb": [si.SiMongodb, "#47a248"], "firebase": [si.SiFirebase, "#ffca28"],
  "supabase": [si.SiSupabase, "#3ecf8e"], "supabase (pgvector)": [si.SiSupabase, "#3ecf8e"], "supabase pgvector": [si.SiSupabase, "#3ecf8e"],
  "n8n": [si.SiN8N, "#ea4b71"], "google gemini": [si.SiGooglegemini, "#8ab4f8"], "gemini": [si.SiGooglegemini, "#8ab4f8"],
  "streamlit": [si.SiStreamlit, "#ff4b4b"], "python": [si.SiPython, "#3776ab"], "aws cloud basics": [FaAws, "#ff9900"],
  "git & github actions (ci/cd)": [si.SiGithubactions, "#2088ff"], "ci/cd": [si.SiGithubactions, "#2088ff"], "vercel": [si.SiVercel, "#8b95a5"],
  "railway": [si.SiRailway, "#a78bfa"], "java": [si.SiOpenjdk, "#ed8b00"], "tableau": [FaChartBar, "#5b8def"],
  "canva": [FaPalette, "#00c4cc"], "google workspace": [si.SiGoogle, "#4285f4"], "google drive": [si.SiGoogledrive, "#34a853"],
  "figma": [si.SiFigma, "#f24e1e"], "html": [si.SiHtml5, "#e34f26"], "css": [FaCss3, "#1572b6"], "javascript": [si.SiJavascript, "#f7df1e"],
  "telegram": [si.SiTelegram, "#26a5e4"], "cloudinary": [si.SiCloudinary, "#3448c5"], "git": [si.SiGit, "#f05032"],
  "efficientnet": [si.SiTensorflow, "#ff6f00"], "tensorflow": [si.SiTensorflow, "#ff6f00"], "fastapi": [si.SiFastapi, "#009688"],
  "vite": [si.SiVite, "#646cff"], "react router": [si.SiReactrouter, "#ca4245"], "framer motion": [si.SiFramer, "#0055ff"], "gsap": [si.SiGreensock, "#88ce02"],
  "three.js": [si.SiThreedotjs, "#8b95a5"], "material ui": [si.SiMui, "#007fff"], "bootstrap": [si.SiBootstrap, "#7952b3"], "axios": [si.SiAxios, "#5a29e4"],
  "styled components": [si.SiStyledcomponents, "#db7093"], "websocket": [si.SiSocketdotio, "#8b95a5"], "rabbitmq": [si.SiRabbitmq, "#ff6600"], "jwt": [si.SiJsonwebtokens, "#d63aff"],
  "mongoose": [si.SiMongoose, "#c43d3d"], "stripe": [si.SiStripe, "#635bff"], "cypress": [si.SiCypress, "#69d3a7"], "vitest": [si.SiVitest, "#6e9f18"], "testing library": [si.SiTestinglibrary, "#e33332"], "hugging face": [si.SiHuggingface, "#ffcc4d"], "google sheets": [si.SiGooglesheets, "#34a853"], "google custom search": [si.SiGoogle, "#4285f4"], "rest api": [FaServer, "#38bdf8"], "restful api design": [FaServer, "#38bdf8"],
  "genesys cloud": [FaHeadset, "#ff4f1f"], "ivr": [FaHeadset, "#ff4f1f"], "routing": [FaProjectDiagram, "#ff4f1f"],
  "bot flow": [FaHeadset, "#ff4f1f"], "web messaging": [FaHeadset, "#ff4f1f"], "rag": [si.SiGooglegemini, "#8ab4f8"],
  "ai agents & rag": [si.SiGooglegemini, "#8ab4f8"], "ai agents & rag ": [si.SiN8N, "#ea4b71"], "microsoft office": [FaCode, "#d83b01"], "mongodb ": [si.SiMongodb, "#47a248"],
};

export const hasIcon = (name: string) => name.toLowerCase() in MAP;

export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const hit = MAP[name.toLowerCase()];
  if (!hit) return null;
  const [Ico, color] = hit;
  return <Ico size={size} color={color} aria-hidden />;
}
