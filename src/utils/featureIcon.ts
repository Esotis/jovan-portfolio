import type { IconType } from "react-icons";
import { FaBookOpen, FaBug, FaCamera, FaChartLine, FaComments, FaHistory, FaLightbulb, FaMicrophone, FaProjectDiagram, FaNewspaper, FaSearch, FaShieldAlt, FaStar } from "react-icons/fa";

// Memilih ikon berbeda untuk tiap fitur berdasarkan kata kunci
const RULES: [RegExp, IconType][] = [
  [/upload|photo|classif/i, FaCamera], [/history/i, FaHistory], [/forum|communit/i, FaComments], [/recommend/i, FaLightbulb],
  [/dashboard|analytics/i, FaChartLine], [/router|workflow/i, FaProjectDiagram], [/citation|retriev/i, FaBookOpen],
  [/scholarship|search/i, FaSearch], [/news|scrap/i, FaNewspaper], [/voice|text/i, FaMicrophone], [/error|log/i, FaBug], [/disclaimer|diagnos/i, FaShieldAlt],
];
export const featureIcon = (t: string): IconType => RULES.find(([r]) => r.test(t))?.[1] ?? FaStar;
