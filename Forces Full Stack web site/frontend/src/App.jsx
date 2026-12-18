import { useState, useEffect, useMemo, useCallback } from "react";
import {
  Briefcase,
  Clock,
  Layers,
  Activity,
  Sparkles,
  Sun,
  Moon,
  LogIn,
  UserPlus,
  ArrowLeft,
  Lock,
  Unlock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  Video,
  Menu,
  X,
  LogOut,
  Brain,
  Shapes,
  Globe2,
  BookOpen,
  UserRound,
  Mail,
  Eye,
  EyeOff,
  Users,
  ShieldCheck,
  BarChart3,
  Database,
  ClipboardList,
  CalendarDays,
} from "lucide-react";
import AdminManagementPage from "./components/admin/AdminManagementPage.jsx";
import { motion } from "framer-motion";
import { useToast } from "./components/shared/toastContext.js";
import armyLogoImage from "./assets/img-2.png";
import navyLogoImage from "./assets/img-4.png";
import airForceCardImage from "./assets/img-5.jpeg";
import airForceLogoImage from "./assets/img-6.png";
import brandLogoImage from "./assets/img-8.jpg";
import verbalCbtImage from "./assets/img-9.jpeg";
import nonVerbalCbtImage from "./assets/image-10.jpg";
import generalKnowledgeCbtImage from "./assets/img-11.jpeg";
import academicCbtImage from "./assets/image-12.jpg";
import siteBackground13 from "./assets/img-13.jpeg";
import siteBackground14 from "./assets/img-14.jpeg";
import siteBackground15 from "./assets/img-15.jpeg";
import siteBackground17 from "./assets/img-17.jpeg";
import siteBackground18 from "./assets/img-18.jpeg";
import siteBackground19 from "./assets/img-19.jpeg";
import siteBackground20 from "./assets/img-20.jpeg";
import siteBackground21 from "./assets/img-21.jpeg";
import "./index.css";

const SITE_BACKGROUND_IMAGES = [
  siteBackground13,
  siteBackground14,
  siteBackground15,
  siteBackground17,
  siteBackground18,
  siteBackground19,
  siteBackground20,
  siteBackground21,
];

function RotatingSiteBackground({ activeRoute, darkMode }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveImageIndex((currentIndex) => (currentIndex + 1) % SITE_BACKGROUND_IMAGES.length);
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, []);

  const overlay = activeRoute === "home"
    ? darkMode
      ? "rgba(2, 6, 23, 0.42), rgba(2, 6, 23, 0.54)"
      : "rgba(248, 250, 252, 0.14), rgba(248, 250, 252, 0.22)"
    : darkMode
      ? "rgba(2, 6, 23, 0.57), rgba(2, 6, 23, 0.66)"
      : "rgba(248, 250, 252, 0.4), rgba(248, 250, 252, 0.48)";

  return (
    <div className="site-background-rotator" aria-hidden="true">
      {SITE_BACKGROUND_IMAGES.map((image, index) => (
        <span
          key={image}
          className={`site-background-slide${index === activeImageIndex ? " is-active" : ""}`}
          style={{ backgroundImage: `linear-gradient(${overlay}), url("${image}")` }}
        />
      ))}
    </div>
  );
}

const PROGRESS_STORAGE_KEY = "pakforces_cadet_progress_v2";
const LEVELS = [1, 2, 3, 4, 5];
const MEDICAL_CHECKS = [
  { key: "height", label: "Height", detail: "Minimum 5 ft 4 in (162.5 cm) for most Army posts; Navy and Air Force standards vary — check your post's advertisement." },
  { key: "weight", label: "Weight & BMI", detail: "Your weight must match your height under BMI standards (approx. 17–23). Underweight or overweight candidates are given time to improve." },
  { key: "eyesight", label: "Eyesight & colour vision", detail: "6/6 vision (with or without glasses within official limits) and normal colour vision are required for most posts." },
  { key: "chest", label: "Chest measurement", detail: "Minimum 79 cm (31 in) with at least 5 cm expansion for male candidates, where applicable." },
  { key: "run1600m", label: "1.6 km run", detail: "Complete 1.6 km within the time set for your post (commonly around 8–9 minutes). Build stamina gradually." },
  { key: "pushups", label: "Push-ups & sit-ups", detail: "Meet the minimum repetitions for your post (commonly 15–20 push-ups and sit-ups within 2 minutes)." },
  { key: "chinups", label: "Chin-ups / pull-ups", detail: "Commonly 3 or more chin-ups are expected for Army posts; train grip and back strength safely." },
  { key: "hearing", label: "Hearing & ENT", detail: "Normal hearing in both ears, with no chronic ear, nose or throat disease." },
  { key: "teeth", label: "Dental health", detail: "Healthy teeth and gums with enough dental points; treat cavities and major dental problems before the medical." },
  { key: "general", label: "General health & posture", detail: "No flat foot, knock knees, major surgery or chronic disease affecting service. Carry your original documents to the medical." },
];
const PREPARATION_SUBJECTS = [
  "Verbal Intelligence",
  "Non-Verbal Intelligence",
  "Physics",
  "Mathematics",
  "General Knowledge",
  "English",
];
const SUBJECTS = [...PREPARATION_SUBJECTS, "Biology"];
const SUBJECT_DESCRIPTIONS = {
  "Verbal Intelligence": "Sequences, word logic and verbal reasoning",
  "Non-Verbal Intelligence": "Visual patterns, shapes and spatial reasoning",
  Physics: "Core concepts, units and applied calculations",
  Biology: "Cells, human biology and life sciences",
  Mathematics: "Algebra, arithmetic and quantitative reasoning",
  "General Knowledge": "World capitals and general awareness",
  English: "Vocabulary, synonyms and antonyms",
};
const CBT_CATEGORIES = [
  {
    id: "verbal",
    title: "Verbal",
    description: "Word logic, vocabulary and language reasoning.",
    subjects: ["Verbal Intelligence"],
    visualClass: "cbt-art-verbal",
    icon: Brain,
    image: verbalCbtImage,
  },
  {
    id: "non-verbal",
    title: "Non-Verbal",
    description: "Visual patterns, sequences and spatial reasoning.",
    subjects: ["Non-Verbal Intelligence"],
    visualClass: "cbt-art-nonverbal",
    icon: Shapes,
    image: nonVerbalCbtImage,
  },
  {
    id: "general-knowledge",
    title: "General Knowledge",
    description: "Capitals and general awareness questions.",
    subjects: ["General Knowledge"],
    visualClass: "cbt-art-knowledge",
    icon: Globe2,
    image: generalKnowledgeCbtImage,
  },
  {
    id: "academic",
    title: "Academic",
    description: "Physics and mathematics practice questions.",
    subjects: ["Physics", "Mathematics"],
    visualClass: "cbt-art-academic",
    icon: BookOpen,
    image: academicCbtImage,
  },
];
const FMT_POST_TITLE = "Female Medical Technician (FMT)";

function isFmtPost(forceId, postTitle) {
  return forceId === "navy" && postTitle === FMT_POST_TITLE;
}

function getSubjectsForPost(forceId, postTitle) {
  return isFmtPost(forceId, postTitle)
    ? PREPARATION_SUBJECTS.map((subject) => subject === "Mathematics" ? "Biology" : subject)
    : PREPARATION_SUBJECTS;
}

function getCbtCategoryForPost(category, forceId, postTitle) {
  if (category?.id === "academic" && isFmtPost(forceId, postTitle)) {
    return {
      ...category,
      description: "Physics and biology practice questions.",
      subjects: ["Physics", "Biology"],
    };
  }
  return category;
}
const QUESTIONS_PER_SUBJECT = 100;
const CBT_QUESTIONS_PER_LEVEL = 50;
const CBT_QUESTION_COUNT = 200;
const CBT_LEVEL_DURATION_SECONDS = 30 * 60;
const CBT_STORAGE_KEY = "pakforces_cbt_results_v1";
const SESSION_PROFILE_KEY = "pakforces_cadet_session_v1";
const ADMIN_USERS_KEY = "pakforces_admin_users_v1";
const ADMIN_VACANCIES_KEY = "pakforces_admin_vacancies_v1";
const ADMIN_MEDICAL_KEY = "pakforces_admin_medical_v2";
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "https://pakforces-backend.vercel.app/api").replace(/\/$/, "");
let apiAccessToken = null;
let refreshTokenRequest = null;

async function parseApiResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status}).`);
  }
  return data;
}

async function refreshApiAccessToken() {
  if (!refreshTokenRequest) {
    refreshTokenRequest = fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    })
      .then(async (response) => {
        if (response.status === 401 || response.status === 403) {
          apiAccessToken = null;
          return null;
        }
        const data = await parseApiResponse(response);
        apiAccessToken = data.accessToken;
        return apiAccessToken;
      })
      .finally(() => {
        refreshTokenRequest = null;
      });
  }
  return refreshTokenRequest;
}

async function apiRequest(path, options = {}) {
  const send = () => {
    const headers = new Headers(options.headers || {});
    if (options.body !== undefined) headers.set("Content-Type", "application/json");
    if (apiAccessToken) headers.set("Authorization", `Bearer ${apiAccessToken}`);
    return fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      credentials: "include",
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  };

  let response = await send();
  if (response.status === 401 && !path.startsWith("/auth/")) {
    const refreshedToken = await refreshApiAccessToken();
    if (refreshedToken) {
      response = await send();
    } else {
      apiAccessToken = null;
    }
  }
  return parseApiResponse(response);
}

function loadStoredData(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.error(`Unable to load ${key} from browser storage.`, error);
    return fallback;
  }
}

function saveStoredData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key} in browser storage.`, error);
  }
}

function loadStoredArray(key, fallback) {
  const stored = loadStoredData(key, fallback);
  return Array.isArray(stored) ? stored : fallback;
}

function formatVacancyDate(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime())
    ? new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date)
    : "Check official notice";
}

function formatVacancyTitle(value) {
  return String(value || "")
    .replace(/([a-z])(?=[A-Z])/g, "$1 ")
    .replace(/([A-Za-z])(?=\d)/g, "$1 ")
    .replace(/(\d)(?=[A-Za-z])/g, "$1 ")
    .replace(/([A-Za-z0-9])(?=[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF])/g, "$1 ")
    .replace(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF])(?=[A-Za-z0-9])/g, "$1 ")
    .replace(/\s+/g, " ")
    .trim();
}

function getVacancyDeadline(vacancy) {
  if (vacancy.lastDate) {
    const storedDate = new Date(vacancy.lastDate);
    if (!Number.isNaN(storedDate.getTime())) {
      return new Date(storedDate.getFullYear(), storedDate.getMonth(), storedDate.getDate());
    }
  }

  const dateMatch = String(vacancy.title || "").match(
    /\b(\d{1,2})\s+([A-Za-z]{3,9})[,.]?\s+(\d{4})\b/
  );
  if (!dateMatch) return null;

  const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const monthIndex = months.findIndex((month) => month === dateMatch[2].slice(0, 3).toLowerCase());
  if (monthIndex < 0) return null;

  const day = Number(dateMatch[1]);
  const year = Number(dateMatch[3]);
  const deadline = new Date(year, monthIndex, day);
  return deadline.getFullYear() === year && deadline.getMonth() === monthIndex && deadline.getDate() === day
    ? deadline
    : null;
}

function getVacancyDaysLeft(deadline) {
  const today = new Date();
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const deadlineUtc = Date.UTC(deadline.getFullYear(), deadline.getMonth(), deadline.getDate());
  return Math.round((deadlineUtc - todayUtc) / 86400000);
}

function loadStoredUsers() {
  return loadStoredArray(ADMIN_USERS_KEY, [])
    .filter((user) => user && typeof user === "object")
    .map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      forceId: user.forceId,
      postTitle: user.postTitle,
    }));
}

function getSubjectQuestionCount(subject, defaultCount = QUESTIONS_PER_SUBJECT, managedBank = null) {
  if (managedBank && Array.isArray(managedBank[subject])) return managedBank[subject].length;
  return defaultCount;
}

function getLevelQuestionCount(defaultCount = QUESTIONS_PER_SUBJECT, subjects = SUBJECTS, managedBank = null) {
  return subjects.reduce(
    (total, subject) => total + getSubjectQuestionCount(subject, defaultCount, managedBank),
    0
  );
}

function getCbtCategoryQuestionCount(category, managedBank = null) {
  if (category?.id === "verbal") return getSubjectQuestionCount("Verbal Intelligence", QUESTIONS_PER_SUBJECT, managedBank);
  if (category?.id === "non-verbal") return getSubjectQuestionCount("Non-Verbal Intelligence", QUESTIONS_PER_SUBJECT, managedBank);
  return getLevelQuestionCount(CBT_QUESTION_COUNT, category?.subjects || [], managedBank);
}

function getSubjectQuestionCountFromBank(subject, defaultCount, managedBank) {
  return getSubjectQuestionCount(subject, defaultCount, managedBank);
}

function getCbtCategoryQuestionCountFromBank(category, managedBank) {
  return getCbtCategoryQuestionCount(category, managedBank);
}

const FORCES_DATA = {
  army: {
    id: "army",
    name: "PAK ARMY",
    commandTitle: "PAK ARMY COMMAND CENTER",
    subtitle: "PMA Long Course, TCC, AFNS, AMC, Clerk & Sepahi",
    image: siteBackground18,
    logo: armyLogoImage,
    badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30",
    bannerClass: "from-emerald-950 via-teal-900 to-emerald-800 text-white",
    btnClass: "bg-emerald-500 hover:bg-emerald-600 text-white",
    accentText: "text-emerald-600 dark:text-emerald-400",
    cardClass: "force-card-army",
    posts: [
      {
        id: "pma",
        title: "PMA Long Course",
        qual: "FA / FSc or equivalent with minimum 50–60% marks (hopefuls awaiting result eligible per PMA rules)",
        age: "17 to 22 years (serving Army soldiers: 17 to 23 years)",
        height: "Minimum 5 ft 4 in (162.5 cm) for male candidates",
        stages: "Initial Intelligence (Verbal & Non-Verbal), Academic MCQs, Physical Test & ISSB",
        seats: "1,200+",
        lastDate: "15 Dec 2026",
        status: "Active",
      },
      {
        id: "tcc",
        title: "TCC (Technical Cadet Course)",
        qual: "FSc Pre-Engineering with minimum 60% marks",
        age: "17 to 21 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Initial Test, Engineering Academic MCQs, Physical Test & ISSB",
        seats: "350+",
        lastDate: "20 Dec 2026",
        status: "Active",
      },
      {
        id: "afns",
        title: "AFNS (Armed Forces Nursing Service)",
        qual: "FSc Pre-Medical with minimum 50–60% marks",
        age: "17 to 25 years (Unmarried Female)",
        height: "Minimum 5 ft (152.4 cm)",
        stages: "Initial Intelligence & Academic Test, Medical & Interview",
        seats: "600+",
        lastDate: "28 Dec 2026",
        status: "Active",
      },
      {
        id: "amc",
        title: "AMC (Army Medical Corps)",
        qual: "MBBS / Pre-Medical with PMDC registration",
        age: "Up to 28 years",
        height: "Standard Army medical & height criteria",
        stages: "Initial Written/Interview, Medical Examination & Selection Board",
        seats: "250+",
        lastDate: "05 Jan 2027",
        status: "Active",
      },
      {
        id: "clerk",
        title: "Clerk",
        qual: "Intermediate (FA / FSc / ICS)",
        age: "17.5 to 23 years",
        height: "Minimum 5 ft 3 in (160 cm)",
        stages: "Initial Test, Typing/Computer Test, Physical & Medical",
        seats: "400+",
        lastDate: "12 Jan 2027",
        status: "Active",
      },
      {
        id: "sepahi",
        title: "Sepahi (Soldier)",
        qual: "Matric (Science / Arts)",
        age: "17.5 to 23 years",
        height: "Minimum 5 ft 6 in (167.6 cm)",
        stages: "Physical Test (Run, Push-ups, Sit-ups), Written Test & Medical",
        seats: "1,500+",
        lastDate: "18 Jan 2027",
        status: "Active",
      },
    ],
  },
  navy: {
    id: "navy",
    name: "PAK NAVY",
    commandTitle: "PAK NAVY COMMAND CENTER",
    subtitle: "PN Cadet / PNP, Naval Police, FMT, Sailors & SSC Officers",
    image: siteBackground13,
    logo: navyLogoImage,
    badgeClass: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30",
    bannerClass: "from-sky-950 via-blue-900 to-cyan-800 text-white",
    btnClass: "bg-sky-500 hover:bg-sky-600 text-white",
    accentText: "text-sky-600 dark:text-sky-400",
    cardClass: "force-card-navy",
    posts: [
      {
        id: "pn-cadet",
        title: "PN Cadet / PNP (Permanent Commission)",
        qual: "FSc / ICS with Physics & Math (minimum 60% marks)",
        age: "16.5 to 21 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Intelligence Test, Academic MCQs, Physical, Medical & ISSB",
        seats: "450+",
        lastDate: "18 Dec 2026",
        status: "Active",
      },
      {
        id: "naval-police",
        title: "Naval Police (NP)",
        qual: "See the current official Pakistan Navy recruitment notice for education and marks",
        age: "As stated in the current recruitment notice",
        height: "As stated in the current recruitment notice",
        stages: "Intelligence & academic test, physical, medical and interview",
        seats: "See official notice",
        lastDate: "See current notice",
        status: "Active",
      },
      {
        id: "fmt",
        title: "Female Medical Technician (FMT)",
        qual: "See the current official Pakistan Navy recruitment notice for education and marks",
        age: "As stated in the current recruitment notice",
        height: "As stated in the current recruitment notice",
        stages: "Initial test, medical screening, interview and final selection",
        seats: "See official notice",
        lastDate: "See current notice",
        status: "Active",
      },
      {
        id: "marine-sailor",
        title: "Marine Sailor",
        qual: "Matric Science with minimum 60% marks",
        age: "17 to 21 years",
        height: "Minimum 5 ft 6 in (167.6 cm)",
        stages: "Initial Test, Physical & Swim Fitness, Medical & Interview",
        seats: "500+",
        lastDate: "24 Dec 2026",
        status: "Active",
      },
      {
        id: "technical-sailor",
        title: "Technical Sailor",
        qual: "Matric Science with minimum 65% marks",
        age: "17 to 21 years",
        height: "Minimum 5 ft 6 in (167.6 cm)",
        stages: "Initial Intelligence & Technical MCQs, Physical & Medical",
        seats: "550+",
        lastDate: "30 Dec 2026",
        status: "Active",
      },
      {
        id: "ssc-navy",
        title: "Short Service Commission (SSC)",
        qual: "BS / BE / Master's degree with minimum 2.5 CGPA or 60% marks",
        age: "Up to 28–30 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Written/Intelligence Screening, Medical & Selection Board",
        seats: "200+",
        lastDate: "10 Jan 2027",
        status: "Active",
      },
    ],
  },
  airforce: {
    id: "airforce",
    name: "PAK AIR FORCE",
    commandTitle: "PAK AIR FORCE COMMAND CENTER",
    subtitle: "GD Pilot, Aeronautical Engg, Airmen & Logistics/Admin",
    image: siteBackground20,
    logo: airForceLogoImage,
    badgeClass: "bg-amber-400/20 text-amber-800 dark:text-amber-300 border border-amber-400/40",
    bannerClass: "from-amber-950 via-yellow-900 to-amber-800 text-white",
    btnClass: "bg-amber-400 hover:bg-amber-500 text-slate-950",
    accentText: "text-amber-600 dark:text-amber-400",
    cardClass: "force-card-airforce",
    posts: [
      {
        id: "gd-pilot",
        title: "GD Pilot (General Duty Pilot)",
        qual: "FA / FSc / ICS with minimum 60% marks",
        age: "16.5 to 22 years",
        height: "Minimum 5 ft 4 in (162.5 cm) & strict aviation eyesight",
        stages: "Intelligence Test, Academic MCQs, Medical, Physical & ISSB",
        seats: "300+",
        lastDate: "22 Dec 2026",
        status: "Active",
      },
      {
        id: "aero-engg",
        title: "Aeronautical Engineering",
        qual: "FSc Pre-Engineering with minimum 60% marks",
        age: "16.5 to 22 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Intelligence & Engineering MCQs, Medical & ISSB",
        seats: "220+",
        lastDate: "27 Dec 2026",
        status: "Active",
      },
      {
        id: "airmen",
        title: "Airmen",
        qual: "Matric Science with minimum 60% marks",
        age: "16 to 22 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Initial Test, Physical Test, Medical & Interview",
        seats: "750+",
        lastDate: "08 Jan 2027",
        status: "Active",
      },
      {
        id: "logistics-admin",
        title: "Logistics & Admin",
        qual: "Intermediate (FA / FSc / ICS) with minimum 60% marks",
        age: "16.5 to 22 years",
        height: "Minimum 5 ft 4 in (162.5 cm)",
        stages: "Initial Intelligence & Academic Test, Medical & ISSB",
        seats: "280+",
        lastDate: "15 Jan 2027",
        status: "Active",
      },
    ],
  },
};

const VACANCIES_LIST = Object.values(FORCES_DATA).flatMap((force) =>
  force.posts.map((post) => ({
    id: `${force.id}-${post.id}`,
    force: force.id,
    forceName: force.name,
    post: post.title,
    qual: post.qual,
    age: post.age,
    height: post.height,
    stages: post.stages,
    seats: post.seats,
    lastDate: post.lastDate,
  }))
);

const GUIDANCE_SHORT_VIDEO = {
  title: "Cadet Guidance: Initial Test, 5-Level MCQs, CBT & Medical",
  duration: "00:45 Guidance Short",
  src: "/videos/guidance.mp4",
  tips: [
    "Har subject ka question bank backend se load hota hai aur us ke questions alag manage hote hain.",
    "Kam az kam 60% score par agla level unlock hota hai aur aapki progress browser mein save rehti hai.",
    "Initial test ke saath Physical/BMI standards aur CBT speed par rozana practice karein.",
  ],
};

function createSubjectQuestion(subject, number, id, level, managedBank = null) {
  const managedQuestion = managedBank?.[subject]?.[number - 1];
  return managedQuestion
    ? { ...managedQuestion, id, subject, level, number }
    : null;
}

function generateLevelQuestionBank(
  forceId,
  postTitle,
  level,
  questionsPerSubject = QUESTIONS_PER_SUBJECT,
  subjects = SUBJECTS,
  managedBank = null
) {
  return subjects.flatMap((subject) => {
    const subjectQuestionCount = getSubjectQuestionCount(subject, questionsPerSubject, managedBank);
    return Array.from({ length: subjectQuestionCount }, (_, index) => {
      const number = index + 1;
      const id = `${forceId}-${postTitle}-L${level}-${subject}-${number}`;
      return {
        ...createSubjectQuestion(subject, number, id, level, managedBank),
        level,
      };
    });
  });
}

function generateCbtQuestionBank(forceId, postTitle, category, managedBank = null) {
  if (category.id === "verbal" || category.id === "non-verbal") {
    const subject = category.id === "verbal"
      ? "Verbal Intelligence"
      : "Non-Verbal Intelligence";
    const bank = managedBank?.[subject] || [];
    return bank.map((question, index) => ({
      ...question,
      subject,
      id: `${forceId}-${postTitle}-${category.id}-CBT-${index + 1}`,
      number: index + 1,
      level: Math.floor(index / CBT_QUESTIONS_PER_LEVEL) + 1,
    }));
  }

  const questionsPerSubject =
    category.id === "non-verbal" || category.id === "general-knowledge"
      ? CBT_QUESTION_COUNT
      : QUESTIONS_PER_SUBJECT;

  return generateLevelQuestionBank(forceId, postTitle, 1, questionsPerSubject, category.subjects, managedBank)
    .map((question, index) => ({
      ...question,
      id: `${forceId}-${postTitle}-${category.id}-CBT-${index + 1}`,
      number: index + 1,
      level: Math.floor(index / CBT_QUESTIONS_PER_LEVEL) + 1,
    }));
}

function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadSavedCbtResults() {
  try {
    const raw = localStorage.getItem(CBT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadSavedSessionProfile() {
  try {
    const raw = localStorage.getItem(SESSION_PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const toast = useToast();
  const [savedSessionProfile] = useState(loadSavedSessionProfile);
  const [darkMode, setDarkMode] = useState(true);
  const [activeRoute, setActiveRoute] = useState("login"); // home | force-details | login | levels | progress | cbt | medical | vacancies | video
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginMode, setLoginMode] = useState("login");
  const [showForceTabs, setShowForceTabs] = useState(true);
  const [loginRole, setLoginRole] = useState(savedSessionProfile?.role || "student");
  const [selectedForce, setSelectedForce] = useState(savedSessionProfile?.forceId || "army");
  const [selectedPost, setSelectedPost] = useState(savedSessionProfile?.postTitle || "PMA Long Course");
  const [cadetName, setCadetName] = useState(savedSessionProfile?.name || "");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState(loadStoredUsers);
  const [managedVacancies, setManagedVacancies] = useState(() => loadStoredArray(ADMIN_VACANCIES_KEY, VACANCIES_LIST).map((vacancy) => {
    const defaultPost = FORCES_DATA[vacancy.force]?.posts.find((post) => post.title === vacancy.post);
    return {
      ...vacancy,
      height: vacancy.height || defaultPost?.height || "",
      stages: vacancy.stages || defaultPost?.stages || "",
    };
  }));
  const [adminQuestionBank, setAdminQuestionBank] = useState({});
  const [questionBankLoading, setQuestionBankLoading] = useState(true);
  const [questionBankError, setQuestionBankError] = useState("");
  const [medicalRequirements, setMedicalRequirements] = useState(() => loadStoredArray(ADMIN_MEDICAL_KEY, MEDICAL_CHECKS));
  const [authRestoring, setAuthRestoring] = useState(true);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [currentAccountId, setCurrentAccountId] = useState(null);
  const [adminManageTab, setAdminManageTab] = useState("users");
  const [liveVacancies, setLiveVacancies] = useState([]);
  const [selectedVacancyForce, setSelectedVacancyForce] = useState("ALL");
  const [liveVacanciesLoading, setLiveVacanciesLoading] = useState(true);
  const [liveVacanciesError, setLiveVacanciesError] = useState("");
  const [pendingServerVacancies, setPendingServerVacancies] = useState([]);
  const [serverVacanciesLoading, setServerVacanciesLoading] = useState(false);
  const [serverVacancyActionId, setServerVacancyActionId] = useState(null);
  const [serverVacanciesError, setServerVacanciesError] = useState("");

  const [progressMap, setProgressMap] = useState(loadSavedProgress);
  const [cbtHistory, setCbtHistory] = useState(loadSavedCbtResults);
  const [latestProgressReport, setLatestProgressReport] = useState(null);

  // Command level state
  const [activeLevel, setActiveLevel] = useState(1);
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [pageIdx, setPageIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [lockNotice, setLockNotice] = useState("");

  // CBT state
  const [cbtCategoryId, setCbtCategoryId] = useState(null);
  const [cbtLevel, setCbtLevel] = useState(null);
  const [cbtStarted, setCbtStarted] = useState(false);
  const [cbtIdx, setCbtIdx] = useState(0);
  const [cbtAnswers, setCbtAnswers] = useState({});
  const [cbtFeedback, setCbtFeedback] = useState(null);
  const [cbtSecs, setCbtSecs] = useState(CBT_LEVEL_DURATION_SECONDS);
  const [cbtSubmitted, setCbtSubmitted] = useState(false);
  const [cbtResult, setCbtResult] = useState(null);

  // Physical & BMI state
  const [heightFeet, setHeightFeet] = useState(5);
  const [heightInches, setHeightInches] = useState(9);
  const [weightKg, setWeightKg] = useState(68);
  const [candidateAge, setCandidateAge] = useState(20);
  const [gender, setGender] = useState("Male");
  const [chestExpansion, setChestExpansion] = useState(5.5);
  const [fitness, setFitness] = useState({
    eyesight: false,
    run1600m: false,
    pushups: false,
    hearing: false,
  });
  const [medicalSubmitted, setMedicalSubmitted] = useState(false);
  const [submittedBmi, setSubmittedBmi] = useState(null);
  const [medicalForceId, setMedicalForceId] = useState(savedSessionProfile?.forceId || "army");
  const [medicalPostTitle, setMedicalPostTitle] = useState(savedSessionProfile?.postTitle || "PMA Long Course");

  // Login form state
  const [loginPost, setLoginPost] = useState("PMA Long Course");
  const [loginName, setLoginName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const getSubjectQuestionCount = (subject, defaultCount = QUESTIONS_PER_SUBJECT) =>
    getSubjectQuestionCountFromBank(subject, defaultCount, adminQuestionBank);
  const getLevelQuestionCount = (
    defaultCount = QUESTIONS_PER_SUBJECT,
    subjects = studentSubjects
  ) =>
    subjects.reduce((total, subject) => total + getSubjectQuestionCount(subject, defaultCount), 0);
  const getCbtCategoryQuestionCount = (category) =>
    getCbtCategoryQuestionCountFromBank(category, adminQuestionBank);
  const medicalChecks = medicalRequirements;
  const fetchQuestionBanks = useCallback(async () => {
    const banks = await Promise.all(SUBJECTS.map(async (subject) => {
      const data = await apiRequest(`/questions/${encodeURIComponent(subject)}`);
      if (!Array.isArray(data.questions)) {
        throw new Error(`Backend ne ${subject} ka valid question bank nahi bheja.`);
      }
      return [subject, data.questions];
    }));
    return Object.fromEntries(banks);
  }, []);
  const refreshQuestionBanks = useCallback(async (notify = false) => {
    setQuestionBankLoading(true);
    setQuestionBankError("");
    try {
      setAdminQuestionBank(await fetchQuestionBanks());
      if (notify) toast("Question banks refreshed.", { type: "success" });
    } catch (error) {
      setQuestionBankError(error.message);
      if (notify) toast(error.message, { type: "error" });
      console.error("Unable to load question banks from the backend.", error);
    } finally {
      setQuestionBankLoading(false);
    }
  }, [fetchQuestionBanks, toast]);
  const fetchLiveVacancies = useCallback(async () => {
    const data = await apiRequest("/vacancies");
    return Array.isArray(data.vacancies) ? data.vacancies : [];
  }, []);
  const refreshLiveVacancies = useCallback(async () => {
    setLiveVacanciesLoading(true);
    try {
      setLiveVacancies(await fetchLiveVacancies());
      setLiveVacanciesError("");
    } catch (error) {
      setLiveVacanciesError(error.message);
      console.error("Unable to refresh live vacancies.", error);
    } finally {
      setLiveVacanciesLoading(false);
    }
  }, [fetchLiveVacancies]);
  const refreshPendingServerVacancies = useCallback(async (notify = false) => {
    setServerVacanciesLoading(true);
    setServerVacanciesError("");
    try {
      const data = await apiRequest("/admin/vacancies/pending");
      setPendingServerVacancies(Array.isArray(data.vacancies) ? data.vacancies : []);
      if (notify) toast("Pending vacancies refreshed.", { type: "success" });
    } catch (error) {
      setServerVacanciesError(error.message);
      if (notify) toast(error.message, { type: "error" });
      console.error("Unable to load pending server vacancies.", error);
    } finally {
      setServerVacanciesLoading(false);
    }
  }, [toast]);
  const syncServerVacancies = async () => {
    setServerVacanciesLoading(true);
    setServerVacanciesError("");
    try {
      const data = await apiRequest("/admin/vacancies/sync", { method: "POST" });
      toast(
        `Sync checked ${data.result.checked} listings and found ${data.result.newlyDetected} new vacancies.`,
        { type: "success", duration: 6000 }
      );
      await refreshPendingServerVacancies();
    } catch (error) {
      toast(error.message, { type: "error" });
      console.error("Server vacancy sync failed.", error);
    } finally {
      setServerVacanciesLoading(false);
    }
  };
  const reviewServerVacancy = async (id, decision) => {
    setServerVacancyActionId(id);
    setServerVacanciesError("");
    try {
      const data = await apiRequest(`/admin/vacancies/${id}/${decision}`, { method: "PATCH" });
      toast(
        data.message || `Vacancy ${decision === "approve" ? "approved" : "rejected"} successfully.`,
        { type: "success" }
      );
      await refreshPendingServerVacancies();
      if (decision === "approve") await refreshLiveVacancies();
    } catch (error) {
      toast(error.message, { type: "error" });
      console.error(`Could not ${decision} server vacancy.`, error);
    } finally {
      setServerVacancyActionId(null);
    }
  };

  const applyAuthenticatedUser = useCallback((user) => {
    const forceId = (user.selectedForce || "ARMY").toLowerCase();
    const force = FORCES_DATA[forceId] || FORCES_DATA.army;
    const legacyPostIds = {
      "pma-long-course": "pma",
      "army-soldier": "sepahi",
      "navy-sailor": "marine-sailor",
      "gdp-pilot": "gd-pilot",
      "paf-airman": "airmen",
    };
    const targetPost = legacyPostIds[user.targetPost] || user.targetPost;
    const postTitle = force.posts.find((post) => post.id === targetPost)?.title || force.posts[0].title;
    const account = {
      id: String(user.id || user._id),
      name: user.fullName || user.name || "Student",
      email: user.email,
      role: user.role === "ADMIN" ? "admin" : "student",
      forceId,
      postTitle,
    };

    setLoginRole(account.role);
    setSelectedForce(forceId);
    setSelectedPost(postTitle);
    setLoginPost(postTitle);
    setCadetName(account.name);
    setLoginEmail(account.email);
    setCurrentAccountId(account.id);
    setIsLoggedIn(true);
    setShowForceTabs(false);
    setMedicalForceId(forceId);
    setMedicalPostTitle(postTitle);
    setActiveRoute(account.role === "admin" ? "admin" : "home");
    setRegisteredUsers((users) => users.some((item) => item.id === account.id)
      ? users.map((item) => item.id === account.id ? account : item)
      : [...users, account]);
    saveStoredData(SESSION_PROFILE_KEY, {
      name: account.name,
      forceId: account.forceId,
      postTitle: account.postTitle,
      role: account.role,
      accountId: account.id,
    });
    return account;
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (activeRoute === "vacancies") setSelectedVacancyForce("ALL");
  }, [activeRoute]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const token = await refreshApiAccessToken();
        if (!active || !token) return;
        const { user } = await apiRequest("/auth/me");
        if (active) applyAuthenticatedUser(user);
      } catch (error) {
        apiAccessToken = null;
        if (active) {
          toast("Could not connect to the server. Please try again.", { type: "error" });
          console.error("Unable to restore the authenticated session.", error);
        }
      } finally {
        if (active) setAuthRestoring(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [applyAuthenticatedUser, toast]);

  useEffect(() => {
    let active = true;
    fetchLiveVacancies()
      .then((vacancies) => {
        if (active) {
          setLiveVacancies(vacancies);
          setLiveVacanciesError("");
        }
      })
      .catch((error) => {
        if (active) setLiveVacanciesError(error.message);
      })
      .finally(() => {
        if (active) setLiveVacanciesLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchLiveVacancies]);

  useEffect(() => {
    let active = true;
    fetchQuestionBanks()
      .then((banks) => {
        if (active) {
          setAdminQuestionBank(banks);
          setQuestionBankError("");
        }
      })
      .catch((error) => {
        if (active) setQuestionBankError(error.message);
        console.error("Unable to load question banks from the backend.", error);
      })
      .finally(() => {
        if (active) setQuestionBankLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchQuestionBanks]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore storage errors
    }
  }, [progressMap]);

  useEffect(() => {
    try {
      localStorage.setItem(CBT_STORAGE_KEY, JSON.stringify(cbtHistory));
    } catch {
      // ignore storage errors
    }
  }, [cbtHistory]);

  useEffect(() => saveStoredData(ADMIN_USERS_KEY, registeredUsers), [registeredUsers]);
  useEffect(() => saveStoredData(ADMIN_VACANCIES_KEY, managedVacancies), [managedVacancies]);
  useEffect(() => saveStoredData(ADMIN_MEDICAL_KEY, medicalRequirements), [medicalRequirements]);

  const forceConfig = FORCES_DATA[selectedForce] || FORCES_DATA.army;
  const studentSubjects = getSubjectsForPost(selectedForce, selectedPost);
  const homeForces = Object.values(FORCES_DATA).filter(
    (force) => loginRole === "admin" || force.id === selectedForce
  );
  const visibleLiveVacancies = selectedVacancyForce === "ALL"
    ? liveVacancies
    : liveVacancies.filter(
      (vacancy) => String(vacancy.force || "").toUpperCase() === selectedVacancyForce
    );
  const managedPostDetails = managedVacancies.find(
    (vacancy) => vacancy.force === selectedForce && vacancy.post === selectedPost
  );
  const postDetails = {
    ...(forceConfig.posts.find((post) => post.title === selectedPost) || forceConfig.posts[0]),
    ...(managedPostDetails || {}),
    title: selectedPost,
  };
  const medicalForceConfig = FORCES_DATA[medicalForceId] || FORCES_DATA.army;
  const medicalPostOptions = [
    ...medicalForceConfig.posts,
    ...managedVacancies
      .filter((vacancy) => vacancy.force === medicalForceId
        && !medicalForceConfig.posts.some((post) => post.title === vacancy.post))
      .map((vacancy) => ({ id: vacancy.id, title: vacancy.post })),
  ];
  const medicalPostDetails =
    managedVacancies.find((vacancy) => vacancy.force === medicalForceId && vacancy.post === medicalPostTitle)
    || medicalForceConfig.posts.find((p) => p.title === medicalPostTitle)
    || medicalForceConfig.posts[0];

  const progressKey = `${selectedForce}-${selectedPost}`;
  const currentProgress = progressMap[progressKey] || {
    unlockedLevel: 1,
    completedLevels: [],
    scores: {},
    attemptedCounts: {},
    correctCounts: {},
  };
  const preparationProgress = Math.round(
    (currentProgress.completedLevels.length / LEVELS.length) * 100
  );

  const openForceLogin = (forceId, mode = "login") => {
    const force = FORCES_DATA[forceId] || FORCES_DATA.army;
    const currentPost = force.id === selectedForce
      ? force.posts.find((post) => post.title === selectedPost)
      : null;
    setSelectedForce(force.id);
    setLoginPost(currentPost?.title || force.posts[0].title);
    setLoginMode(mode);
    setShowForceTabs(false);
    setActiveRoute("login");
  };

  const openForceDetails = (forceId) => {
    const force = FORCES_DATA[forceId] || FORCES_DATA.army;
    if (force.id !== selectedForce) {
      setSelectedPost(force.posts[0].title);
    }
    setSelectedForce(force.id);
    setActiveRoute("force-details");
  };

  const startPostPreparation = (postTitle) => {
    setSelectedPost(postTitle);
    setLoginPost(postTitle);
    setActiveLevel(progressMap[`${selectedForce}-${postTitle}`]?.unlockedLevel || 1);
    setPageIdx(0);
    setSelectedAnswers({});
    setSubjectFilter("All");
    setLockNotice("");
    setActiveRoute("levels");
  };

  const switchLoginForce = (forceId) => {
    const f = FORCES_DATA[forceId] || FORCES_DATA.army;
    setSelectedForce(forceId);
    setLoginPost(f.posts[0].title);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const normalizedEmail = loginEmail.trim().toLowerCase();
    const signingUp = loginRole !== "admin" && loginMode === "signup";
    setAuthSubmitting(true);
    try {
      let data;
      if (signingUp) {
        const selectedPost = forceConfig.posts.find((post) => post.title === loginPost);
        if (!selectedPost) throw new Error("Please choose a valid course.");
        data = await apiRequest("/auth/register", {
          method: "POST",
          body: {
            fullName: loginName.trim(),
            email: normalizedEmail,
            password: loginPassword,
            selectedForce: selectedForce.toUpperCase(),
            targetPost: selectedPost.id,
          },
        });
      } else {
        data = await apiRequest("/auth/login", {
          method: "POST",
          body: { email: normalizedEmail, password: loginPassword },
        });
      }

      apiAccessToken = data.accessToken;
      const account = applyAuthenticatedUser(data.user);
      setActiveLevel(progressMap[`${account.forceId}-${account.postTitle}`]?.unlockedLevel || 1);
      setPageIdx(0);
      setSelectedAnswers({});
      setSubjectFilter("All");
      setLockNotice("");
      setLoginPassword("");
      setLoginName("");
      toast(
        account.role === "admin"
          ? "Admin login successful."
          : signingUp
            ? "Your account has been created successfully."
            : `Welcome back, ${account.name}.`,
        { type: "success" }
      );
    } catch (error) {
      toast(error.message, { type: "error" });
      console.error("Authentication request failed.", error);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const saveManagedVacancy = (vacancy) => {
    const isEditing = managedVacancies.some((item) => item.id === vacancy.id);
    setManagedVacancies((current) => {
      const exists = current.some((item) => item.id === vacancy.id);
      return exists
        ? current.map((item) => item.id === vacancy.id ? vacancy : item)
        : [...current, vacancy];
    });
    toast(isEditing ? "Vacancy updated successfully." : "Vacancy added successfully.", {
      type: "success",
    });
  };

  const saveManagedQuestion = async (question) => {
    setQuestionBankError("");
    const isEditing = !question.id.startsWith("question-");
    try {
      const data = await apiRequest(
        isEditing ? `/admin/questions/${encodeURIComponent(question.id)}` : "/admin/questions",
        {
          method: isEditing ? "PATCH" : "POST",
          body: {
            subject: question.subject,
            question: question.question,
            options: question.options,
            correctAnswer: question.correctAnswer,
            explanation: question.explanation,
          },
        }
      );
      setAdminQuestionBank((current) => ({
        ...current,
        [question.subject]: data.questions,
      }));
      toast(isEditing ? "Question updated successfully." : "Question added successfully.", {
        type: "success",
      });
    } catch (error) {
      toast(error.message, { type: "error" });
      console.error("Unable to save question to the backend.", error);
      throw error;
    }
  };

  const saveMedicalRequirement = (requirement) => {
    const isEditing = medicalRequirements.some((item) => item.key === requirement.key);
    setMedicalRequirements((current) => {
      const exists = current.some((item) => item.key === requirement.key);
      return exists
        ? current.map((item) => item.key === requirement.key ? requirement : item)
        : [...current, requirement];
    });
    toast(
      isEditing ? "Medical requirement updated successfully." : "Medical requirement added successfully.",
      { type: "success" }
    );
  };

  const deleteRegisteredUser = (id) => {
    const user = registeredUsers.find((item) => item.id === id);
    if (!user || id === currentAccountId) return;
    setRegisteredUsers((current) => current.filter((item) => item.id !== id));
    toast("User account deleted successfully.", { type: "success" });
  };

  const deleteManagedVacancy = (id) => {
    setManagedVacancies((current) => current.filter((item) => item.id !== id));
    toast("Vacancy deleted successfully.", { type: "success" });
  };

  const deleteManagedQuestion = async (subject, id) => {
    setQuestionBankError("");
    try {
      const data = await apiRequest(`/admin/questions/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      setAdminQuestionBank((current) => ({
        ...current,
        [subject]: data.questions,
      }));
      toast("Question deleted successfully.", { type: "success" });
    } catch (error) {
      toast(error.message, { type: "error" });
      console.error("Unable to delete question from the backend.", error);
    }
  };

  const deleteMedicalRequirement = (key) => {
    setMedicalRequirements((current) => current.filter((item) => item.key !== key));
    toast("Medical requirement deleted successfully.", { type: "success" });
  };

  const handleLogout = async () => {
    try {
      await apiRequest("/auth/logout", { method: "POST" });
      apiAccessToken = null;
    } catch (error) {
      toast(`Logout failed: ${error.message}`, { type: "error" });
      console.error("Logout request failed.", error);
      return;
    }
    setIsLoggedIn(false);
    setCurrentAccountId(null);
    setCadetName("");
    setLoginName("");
    setLoginEmail("");
    setLoginPassword("");
    setLoginRole("student");
    setShowForceTabs(true);
    setMobileMenuOpen(false);
    try {
      localStorage.removeItem(SESSION_PROFILE_KEY);
    } catch {
      // ignore storage errors
    }
    setActiveRoute("login");
    toast("You have been logged out.", { type: "success" });
  };

  const startCbtCategory = (category) => {
    setCbtCategoryId(category.id);
    setCbtLevel(null);
    setCbtStarted(false);
    setCbtIdx(0);
    setCbtAnswers({});
    setCbtFeedback(null);
    setCbtSecs(CBT_LEVEL_DURATION_SECONDS);
    setCbtSubmitted(false);
    setCbtResult(null);
  };

  const returnToCbtCategories = () => {
    setCbtCategoryId(null);
    setCbtLevel(null);
    setCbtStarted(false);
    setCbtIdx(0);
    setCbtAnswers({});
    setCbtFeedback(null);
    setCbtSecs(CBT_LEVEL_DURATION_SECONDS);
    setCbtSubmitted(false);
    setCbtResult(null);
  };

  const returnToForces = () => {
    returnToCbtCategories();
    setActiveRoute(loginRole === "admin" ? "admin" : "home");
  };

  const returnToCbtLevels = () => {
    setCbtLevel(null);
    setCbtStarted(false);
    setCbtIdx(0);
    setCbtAnswers({});
    setCbtFeedback(null);
    setCbtSecs(CBT_LEVEL_DURATION_SECONDS);
    setCbtSubmitted(false);
    setCbtResult(null);
  };

  const questionBank = useMemo(
    () => generateLevelQuestionBank(
      selectedForce,
      selectedPost,
      activeLevel,
      QUESTIONS_PER_SUBJECT,
      getSubjectsForPost(selectedForce, selectedPost),
      adminQuestionBank
    ),
    [selectedForce, selectedPost, activeLevel, adminQuestionBank]
  );

  const filteredQuestions = useMemo(
    () =>
      subjectFilter === "All"
        ? []
        : questionBank.filter((q) => q.subject === subjectFilter),
    [questionBank, subjectFilter]
  );

  const PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PER_PAGE));
  const currentQuestions = filteredQuestions.slice(
    pageIdx * PER_PAGE,
    pageIdx * PER_PAGE + PER_PAGE
  );

  const finalizeLevelSession = useCallback(() => {
    const attemptedCount = Object.keys(selectedAnswers).length;
    let correctCount = 0;
    questionBank.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) correctCount += 1;
    });

    const scorePct = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
    const incorrectCount = attemptedCount - correctCount;
    const passed = attemptedCount === questionBank.length && scorePct >= 60;

    const nextUnlocked = passed
      ? Math.min(5, Math.max(currentProgress.unlockedLevel, activeLevel + 1))
      : currentProgress.unlockedLevel;

    setProgressMap((prev) => {
      const existing = prev[progressKey] || {
        unlockedLevel: 1,
        completedLevels: [],
        scores: {},
        attemptedCounts: {},
        correctCounts: {},
      };
      const best = Math.max(existing.scores[activeLevel] || 0, scorePct);
      const savedBest = attemptedCount === questionBank.length ? best : existing.scores[activeLevel] || 0;
      const nextDone = passed
        ? Array.from(new Set([...existing.completedLevels, activeLevel]))
        : existing.completedLevels;
      const nextUnl = passed
        ? Math.min(5, Math.max(existing.unlockedLevel, activeLevel + 1))
        : existing.unlockedLevel;

      return {
        ...prev,
        [progressKey]: {
          unlockedLevel: nextUnl,
          completedLevels: nextDone,
          scores: { ...existing.scores, [activeLevel]: savedBest },
          attemptedCounts: {
            ...existing.attemptedCounts,
            [activeLevel]: (existing.attemptedCounts?.[activeLevel] || 0) + attemptedCount,
          },
          correctCounts: {
            ...existing.correctCounts,
            [activeLevel]: (existing.correctCounts?.[activeLevel] || 0) + correctCount,
          },
        },
      };
    });

    setLatestProgressReport({
      forceName: forceConfig.name,
      postTitle: selectedPost,
      level: activeLevel,
      scorePct,
      attempted: attemptedCount,
      correctCount,
      incorrectCount,
      totalCount: questionBank.length,
      passed,
      unlockedLevel: nextUnlocked,
    });

  }, [
    selectedAnswers,
    questionBank,
    currentProgress.unlockedLevel,
    activeLevel,
    progressKey,
    forceConfig.name,
    selectedPost,
  ]);

  const selectedCbtCategory =
    CBT_CATEGORIES.find((category) => category.id === cbtCategoryId) || null;
  const cbtQuestions = useMemo(
    () => selectedCbtCategory
      ? generateCbtQuestionBank(
        selectedForce,
        selectedPost,
        getCbtCategoryForPost(selectedCbtCategory, selectedForce, selectedPost),
        adminQuestionBank
      )
      : [],
    [selectedForce, selectedPost, selectedCbtCategory, adminQuestionBank]
  );
  const cbtLevelCount = Math.ceil(cbtQuestions.length / CBT_QUESTIONS_PER_LEVEL);

  const cbtLevelQuestions = useMemo(
    () => cbtLevel
      ? cbtQuestions.slice(
        (cbtLevel - 1) * CBT_QUESTIONS_PER_LEVEL,
        cbtLevel * CBT_QUESTIONS_PER_LEVEL
      )
      : [],
    [cbtLevel, cbtQuestions]
  );

  const cbtLevelProgress = useMemo(
    () => selectedCbtCategory
      ? Array.from({ length: cbtLevelCount }, (_, index) =>
        cbtHistory[
          `${selectedForce}-${selectedPost}-${selectedCbtCategory.id}-level-${index + 1}`
        ] || null
      )
      : [],
    [cbtHistory, cbtLevelCount, selectedCbtCategory, selectedForce, selectedPost]
  );
  const nextIncompleteCbtLevel = cbtLevelProgress.findIndex((result) => !result?.completed);
  const cbtUnlockedLevel = nextIncompleteCbtLevel < 0
    ? cbtLevelCount + 1
    : nextIncompleteCbtLevel + 1;
  const cbtCompletedLevelCount = cbtLevelProgress.filter((result) => result?.completed).length;
  const cbtOverallAttempted = cbtLevelProgress.reduce(
    (total, result, index) => {
      const questionsInLevel = Math.min(
        CBT_QUESTIONS_PER_LEVEL,
        Math.max(0, cbtQuestions.length - index * CBT_QUESTIONS_PER_LEVEL)
      );
      return total + (result?.completed ? questionsInLevel : result?.attempted || 0);
    },
    0
  );
  const cbtAttempted = Object.keys(cbtAnswers).length;
  const cbtCorrect = cbtLevelQuestions.reduce(
    (total, question, index) => total + (cbtAnswers[index] === question.correctAnswer ? 1 : 0),
    0
  );
  const cbtIncorrect = cbtAttempted - cbtCorrect;
  const cbtAnsweredPercent = cbtLevelQuestions.length
    ? Math.round((cbtAttempted / cbtLevelQuestions.length) * 100)
    : 0;

  const startCbtLevel = (level) => {
    if (!selectedCbtCategory || level > cbtUnlockedLevel || level < 1 || level > cbtLevelCount) {
      return;
    }
    setCbtLevel(level);
    setCbtIdx(0);
    setCbtAnswers({});
    setCbtFeedback(null);
    setCbtSecs(CBT_LEVEL_DURATION_SECONDS);
    setCbtResult(null);
    setCbtSubmitted(false);
    setCbtStarted(true);
  };

  const handleCbtAnswer = (optionIndex) => {
    if (cbtFeedback?.questionIndex === cbtIdx || cbtAnswers[cbtIdx] !== undefined) return;

    const question = cbtLevelQuestions[cbtIdx];
    const isCorrect = optionIndex === question.correctAnswer;

    setCbtAnswers((answers) => ({ ...answers, [cbtIdx]: optionIndex }));
    setCbtFeedback({ questionIndex: cbtIdx, isCorrect, selectedIndex: optionIndex });

    if (cbtIdx < cbtLevelQuestions.length - 1) {
      window.setTimeout(() => {
        setCbtIdx((index) => index + 1);
        setCbtFeedback(null);
      }, 700);
    }
  };

  const completeCbtExam = useCallback((timeExpired = false) => {
    if (
      cbtSubmitted
      || !cbtStarted
      || !selectedCbtCategory
      || cbtLevel === null
      || cbtLevelQuestions.length === 0
    ) return;
    const attempted = Object.keys(cbtAnswers).length;
    const correct = cbtLevelQuestions.reduce(
      (total, question, index) => total + (cbtAnswers[index] === question.correctAnswer ? 1 : 0),
      0
    );
    const total = cbtLevelQuestions.length;
    const incorrect = attempted - correct;
    const completed = attempted === total;
    const result = {
      forceId: selectedForce,
      postTitle: selectedPost,
      categoryId: selectedCbtCategory.id,
      categoryTitle: selectedCbtCategory.title,
      level: cbtLevel,
      attempted,
      correct,
      incorrect,
      unanswered: total - attempted,
      total,
      percentage: Math.round((correct / total) * 100),
      completed,
      timeExpired,
      completedAt: new Date().toISOString(),
    };
    setCbtResult(result);
    setCbtHistory((previous) => {
      const progressKey =
        `${selectedForce}-${selectedPost}-${selectedCbtCategory.id}-level-${cbtLevel}`;
      const previousResult = previous[progressKey];
      return {
        ...previous,
        [progressKey]: {
          ...result,
          completed: completed || previousResult?.completed === true,
          attemptsCount: (previousResult?.attemptsCount || 0) + 1,
          bestCorrect: Math.max(previousResult?.bestCorrect || 0, correct),
        },
      };
    });
    setCbtSubmitted(true);
    setCbtStarted(false);
  }, [
    cbtAnswers,
    cbtLevel,
    cbtLevelQuestions,
    cbtStarted,
    cbtSubmitted,
    selectedCbtCategory,
    selectedForce,
    selectedPost,
  ]);

  useEffect(() => {
    if (
      activeRoute !== "cbt"
      || !selectedCbtCategory
      || !cbtStarted
      || cbtLevel === null
      || cbtSubmitted
    ) return undefined;
    const timer = setInterval(() => {
      if (cbtSecs <= 1) {
        clearInterval(timer);
        completeCbtExam(true);
        setCbtSecs(0);
        return;
      }
      setCbtSecs((seconds) => Math.max(0, seconds - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [
    activeRoute,
    cbtLevel,
    cbtSecs,
    cbtStarted,
    cbtSubmitted,
    selectedCbtCategory,
    completeCbtExam,
  ]);

  const safeHeightFeet = Math.min(8, Math.max(1, Number(heightFeet) || 5));
  const safeHeightInches = Math.min(11, Math.max(0, Number(heightInches) || 0));
  const safeWeightKg = Math.min(300, Math.max(20, Number(weightKg) || 68));
  const heightCm = Number((safeHeightFeet * 30.48 + safeHeightInches * 2.54).toFixed(1));
  const bmi = Number((safeWeightKg / Math.pow(heightCm / 100, 2)).toFixed(1));
  const bmiStatus = submittedBmi === null
    ? "Awaiting submission"
    : submittedBmi < 18.5
      ? "Underweight"
      : submittedBmi >= 25
        ? "Overweight"
        : "Standard Fit";
  const medicalCheckCount = medicalChecks.filter((item) => fitness[item.key]).length;
  const physicalReadiness = medicalChecks.length
    ? Math.round((medicalCheckCount / medicalChecks.length) * 100)
    : 0;
  const cbtMinutes = String(Math.floor(cbtSecs / 60)).padStart(2, "0");
  const cbtSeconds = String(cbtSecs % 60).padStart(2, "0");
  const registeredStudentCount = registeredUsers.filter((user) => user.role === "student").length;
  const cbtAttemptCount = Object.values(cbtHistory).reduce(
    (total, result) => total + (Number(result?.attemptsCount) || 0),
    0
  );
  const adminQuestionCount = Object.values(adminQuestionBank).reduce(
    (total, bank) => total + (Array.isArray(bank) ? bank.length : 0),
    0
  );
  const adminSubjectCount = Object.values(adminQuestionBank).filter(Array.isArray).length;
  const savedLevelScores = Object.values(progressMap)
    .flatMap((progress) => Object.values(progress?.scores || {}))
    .filter((score) => Number.isFinite(score));
  const averageLevelScoreValue = savedLevelScores.length
    ? Math.round(savedLevelScores.reduce((total, score) => total + score, 0) / savedLevelScores.length)
    : 0;
  const averageLevelScore = `${averageLevelScoreValue}%`;
  const adminForceAnalytics = Object.entries(FORCES_DATA).map(([forceId, force]) => ({
    forceId,
    forceName: force.name.replace(/^PAK\s+/i, ""),
    registeredStudents: registeredUsers.filter(
      (user) => user.role === "student" && user.forceId === forceId
    ).length,
    cbtAttempts: Object.values(cbtHistory).reduce(
      (total, result) => total + (
        result?.forceId === forceId ? Number(result.attemptsCount) || 0 : 0
      ),
      0
    ),
  }));
  const adminChartMax = Math.max(
    1,
    ...adminForceAnalytics.flatMap((force) => [force.registeredStudents, force.cbtAttempts])
  );
  const adminChartXs = [48, 190, 332];
  const adminChartY = (value) => 136 - (value / adminChartMax) * 106;
    const buildSmoothPath = (points) => {
    if (points.length < 2) return "";
    let path = `M ${points[0][0]} ${points[0][1]}`;
    for (let index = 0; index < points.length - 1; index += 1) {
      const p0 = points[Math.max(0, index - 1)];
      const p1 = points[index];
      const p2 = points[index + 1];
      const p3 = points[Math.min(points.length - 1, index + 2)];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      path += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`;
    }
    return path;
  };
  const registeredPoints = adminForceAnalytics.map((force, index) => [
    adminChartXs[index],
    adminChartY(force.registeredStudents),
  ]);
  const cbtPoints = adminForceAnalytics.map((force, index) => [
    adminChartXs[index],
    adminChartY(force.cbtAttempts),
  ]);
  const registeredLinePath = buildSmoothPath(registeredPoints);
  const cbtLinePath = buildSmoothPath(cbtPoints);
  const registeredChartArea = `${registeredLinePath} L ${adminChartXs[adminChartXs.length - 1]} 136 L ${adminChartXs[0]} 136 Z`;
  const adminChartSignature = adminForceAnalytics
    .map((force) => `${force.registeredStudents}-${force.cbtAttempts}`)
    .join("|");
  const adminRecentCbtActivities = Object.values(cbtHistory)
    .filter((result) => result?.completedAt)
    .sort((first, second) => Date.parse(second.completedAt) - Date.parse(first.completedAt))
    .slice(0, 3);
  const adminRecentStudents = registeredUsers
    .filter((user) => user.role === "student")
    .slice(-4)
    .reverse();
  const adminProgressRows = Object.entries(progressMap).flatMap(([key, progress]) => {
    const forceId = Object.keys(FORCES_DATA).find((id) => key.startsWith(`${id}-`));
    if (!forceId) return [];
    const scores = Object.values(progress?.scores || {}).filter((score) => Number.isFinite(score));
    const completedLevels = Array.isArray(progress?.completedLevels) ? progress.completedLevels.length : 0;
    if (!scores.length && !completedLevels) return [];
    return [{
      key,
      forceId,
      forceName: FORCES_DATA[forceId].name,
      postTitle: key.slice(forceId.length + 1),
      unlockedLevel: Number(progress?.unlockedLevel) || 1,
      completedLevels,
      averageScore: scores.length
        ? Math.round(scores.reduce((total, score) => total + score, 0) / scores.length)
        : null,
    }];
  });
  const adminPassedLevelCount = adminProgressRows.reduce(
    (total, row) => total + row.completedLevels,
    0
  );
  const openAdminManagement = (tab) => {
    setAdminManageTab(tab);
    setActiveRoute("admin-manage");
    if (tab === "vacancies" && loginRole === "admin") refreshPendingServerVacancies();
  };
  const navigationItems = [
    ...(loginRole === "admin"
      ? [
          { id: "admin", label: "Admin Dashboard" },
          { id: "admin-manage", label: "Manage Content" },
        ]
      : []),
    { id: "home", label: loginRole === "admin" ? "Student Site" : "Home" },
    { id: "vacancies", label: "Live Vacancies" },
    ...(loginRole === "admin"
      ? [
          { id: "levels", label: "Question Bank" },
          { id: "admin-progress", label: "Progress Reports" },
        ]
      : []),
    { id: "cbt", label: "CBT Simulator" },
    { id: "medical", label: "Medical & BMI" },
    ...(loginRole === "admin" ? [] : [{ id: "video", label: "Short Guide" }]),
  ];

  return (
    <div className="cmd-shell">
      <RotatingSiteBackground activeRoute={activeRoute} darkMode={darkMode} />
      {/* LIVE VACANCY TICKER */}
      {isLoggedIn && (
      <div className="vacancy-strip text-white py-2 px-4 text-xs flex items-center gap-3 overflow-hidden">
        <span className="font-extrabold uppercase tracking-wider shrink-0 bg-white/10 border border-white/15 px-2.5 py-1 rounded-full text-[10px]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-300 mr-1.5 align-middle" />
          LIVE VACANCIES
        </span>

        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <div className="animate-vacancy-ticker text-xs">
            {liveVacancies.length ? [...liveVacancies, ...liveVacancies].map((vacancy, index) => (
              <span key={`${vacancy._id || vacancy.id}-${index}`} className="mx-6">
                <strong>{FORCES_DATA[String(vacancy.force).toLowerCase()]?.name || vacancy.force}:</strong>{" "}
                {vacancy.title} ({vacancy.eligibility || "Check official notice"}) — Last Date:{" "}
                <span className="underline font-bold">{formatVacancyDate(vacancy.lastDate)}</span>
              </span>
            )            ) : (
              <span className="mx-6">
                {liveVacanciesLoading
                  ? "Loading approved live vacancies..."
                  : liveVacanciesError
                    ? "Live vacancies are temporarily unavailable."
                    : "No admin-approved vacancies are currently published."}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveRoute("vacancies")}
          className="ticker-action px-3 py-1.5 rounded-lg font-extrabold text-[11px] shrink-0 cursor-pointer"
        >
          View All Jobs
        </button>
      </div>
      )}

      {/* CLEAN NAVBAR */}
      {isLoggedIn && (
      <header className="app-navbar command-navbar sticky top-0 z-40 border-b border-white/15 px-5 py-3 text-white backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveRoute(loginRole === "admin" ? "admin" : "home");
              setMobileMenuOpen(false);
            }}
            className="brand-lockup -ml-1 flex shrink-0 items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="brand-emblem flex h-11 w-11 items-center justify-center rounded-xl">
              <img
                src={brandLogoImage}
                alt="Pakistan Forces Preparation emblem"
                className="brand-image h-full w-full rounded-xl object-contain"
              />
            </span>
            <div>
              <div className="brand-title font-extrabold text-sm tracking-[0.08em]">
                PAK FORCES PREPARATION
              </div>
              <div className="brand-tagline text-[9px]">
                TEST PREPARATION PORTAL • PREPARE TO SERVE THE NATION
              </div>
            </div>
          </button>

          <div className="ml-auto flex items-center justify-end gap-1.5">
            <nav className="hidden items-center justify-end gap-1.5 whitespace-nowrap text-xs font-semibold 2xl:flex">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveRoute(item.id)}
                  className={`nav-link rounded-lg px-2.5 py-1.5 transition cursor-pointer ${
                    activeRoute === item.id
                      ? "nav-link-active font-extrabold"
                      : "bg-white/5 text-white/85 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setDarkMode((previous) => !previous)}
                className="nav-link flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-white hover:bg-white/20"
              >
                {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5 text-white" />}
                <span>{darkMode ? "Light" : "Dark"}</span>
              </button>
            </nav>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((previous) => !previous)}
              className="nav-link flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-2 text-xs font-bold text-white hover:bg-white/20 2xl:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">{mobileMenuOpen ? "Close" : "Menu"}</span>
            </button>
            <div className="flex items-center gap-1.5">
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-extrabold">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-[10px] text-emerald-950">
                    {cadetName.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-28 truncate">{cadetName}</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="nav-signup flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-extrabold sm:px-3.5"
                >
                  <LogOut className="w-3.5 h-3.5" /> Logout
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openForceLogin(selectedForce, "login");
                  }}
                  className="nav-link flex shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-2 text-xs font-extrabold text-white hover:bg-white/20 sm:px-3.5"
                >
                  <LogIn className="w-3.5 h-3.5" /> Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openForceLogin(selectedForce, "signup");
                  }}
                  className="nav-signup flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-extrabold sm:px-3.5"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Sign Up
                </button>
              </>
            )}
            </div>
          </div>

          {mobileMenuOpen && (
            <nav className="order-3 flex w-full flex-wrap items-center justify-end gap-1.5 border-t border-white/15 pt-3 text-xs font-semibold 2xl:hidden" aria-label="Main navigation">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveRoute(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`nav-link rounded-lg px-3 py-2 transition cursor-pointer ${
                    activeRoute === item.id
                      ? "nav-link-active font-extrabold"
                      : "bg-white/5 text-white/85 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setDarkMode((previous) => !previous)}
                className="nav-link flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-white"
              >
                {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5" />}
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>
            </nav>
          )}
        </div>
      </header>
      )}

      <motion.main
          key={activeRoute}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={activeRoute === "login"
          ? "login-page-main flex-1 w-full"
          : "flex-1 max-w-6xl w-full mx-auto px-5 py-7 space-y-7"}
      >
        {isLoggedIn && activeRoute !== "home" && activeRoute !== "login" && activeRoute !== "admin" && (
          <div className="admin-return-row">
            <button
              type="button"
              onClick={() => {
                if (activeRoute === "vacancies" && selectedVacancyForce !== "ALL") {
                  setSelectedVacancyForce("ALL");
                } else {
                  setActiveRoute(loginRole === "admin" ? "admin" : "home");
                }
              }}
              aria-label={activeRoute === "vacancies" && selectedVacancyForce !== "ALL" ? "Back to vacancy cards" : loginRole === "admin" ? "Back to Admin Dashboard" : "Back to Home"}
              title={activeRoute === "vacancies" && selectedVacancyForce !== "ALL" ? "Back to vacancy cards" : loginRole === "admin" ? "Back to Admin Dashboard" : "Back to Home"}
            >
              <ArrowLeft />
            </button>
          </div>
        )}
        {activeRoute === "admin-manage" && (
          <AdminManagementPage
            initialTab={adminManageTab}
            forces={FORCES_DATA}
            users={registeredUsers}
            currentAccountId={currentAccountId}
            onDeleteUser={deleteRegisteredUser}
            vacancies={managedVacancies}
            onSaveVacancy={saveManagedVacancy}
            onDeleteVacancy={deleteManagedVacancy}
            pendingServerVacancies={pendingServerVacancies}
            serverVacanciesLoading={serverVacanciesLoading}
            serverVacancyActionId={serverVacancyActionId}
            serverVacanciesError={serverVacanciesError}
            onRefreshServerVacancies={() => refreshPendingServerVacancies(true)}
            onSyncServerVacancies={syncServerVacancies}
            onReviewServerVacancy={reviewServerVacancy}
            questionsLoading={questionBankLoading}
            questionsError={questionBankError}
            onRefreshQuestions={() => refreshQuestionBanks(true)}
            questions={{
              subjects: SUBJECTS,
              banks: adminQuestionBank,
            }}
            onSaveQuestion={saveManagedQuestion}
            onDeleteQuestion={deleteManagedQuestion}
            apiRequest={apiRequest}
            medicalRequirements={medicalRequirements}
            onSaveRequirement={saveMedicalRequirement}
            onDeleteRequirement={deleteMedicalRequirement}
          />
        )}
        {activeRoute === "admin" && (
          <section className="admin-dashboard">
            <div
              className="admin-hero"
              style={{ "--admin-hero-image": `url("${airForceCardImage}")` }}
            >
              <div>
                <span className="admin-eyebrow"><ShieldCheck /> ADMIN CONTROL CENTER</span>
                <h1>Welcome back, {cadetName || "Administrator"} <span aria-hidden="true">👋</span></h1>
                <p>Manage students, recruitment content and preparation tools from one place.</p>
                <span className="admin-dashboard-ready"><span /> Dashboard ready</span>
              </div>
              <button type="button" onClick={() => setActiveRoute("home")} className="admin-view-site">
                View Student Site <ArrowRight />
              </button>
            </div>

            <div className="admin-stat-grid">
              {[
                {
                  icon: Users,
                  label: "Registered Students",
                  value: registeredStudentCount.toLocaleString(),
                  trend: "Local accounts",
                  tone: "green",
                  onClick: () => openAdminManagement("users"),
                },
                {
                  icon: ClipboardList,
                  label: "CBT Practice Attempts",
                  value: cbtAttemptCount.toLocaleString(),
                  trend: "Recorded locally",
                  tone: "blue",
                  onClick: () => setActiveRoute("cbt"),
                },
                {
                  icon: Briefcase,
                  label: "Live Vacancies",
                  value: managedVacancies.length.toLocaleString(),
                  trend: "Managed listings",
                  tone: "amber",
                  onClick: () => openAdminManagement("vacancies"),
                },
                {
                  icon: BarChart3,
                  label: "Average Score",
                  value: averageLevelScore,
                  trend: "Completed levels",
                  tone: "purple",
                  onClick: () => setActiveRoute("admin-progress"),
                },
              ].map((item) => (
                <button
                  type="button"
                  key={item.label}
                  className={`admin-stat-card admin-stat-${item.tone}`}
                  onClick={item.onClick}
                  aria-label={`${item.label}: ${item.value}. Open section`}
                >
                  <div className="admin-stat-icon"><item.icon /></div>
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                  <b>{item.trend}</b>
                  <ArrowRight className="admin-stat-arrow" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="admin-content-grid">
              <article className="admin-panel admin-performance-panel">
                <div className="admin-panel-heading">
                  <div><span>FORCE-WISE ANALYTICS</span><h2>Students Performance Overview</h2></div>
                  <button type="button" onClick={() => setActiveRoute("admin-progress")}>View reports <ArrowRight /></button>
                </div>
                <div className="admin-performance-content">
                  <div className="admin-performance-chart">
                    <div className="admin-chart-legend">
                      <span><i className="admin-legend-registered" /> Registered candidates</span>
                      <span><i className="admin-legend-attempts" /> CBT attempts</span>
                    </div>
                    <svg
                      className="admin-force-chart"
                      viewBox="0 0 360 170"
                      role="img"
                      aria-label={`Force-wise student performance. ${adminForceAnalytics.map((force) => `${force.forceName}: ${force.registeredStudents} students and ${force.cbtAttempts} CBT attempts`).join("; ")}`}
                    >
                      <defs>
                        <linearGradient id="admin-chart-fill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#10a979" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#10a979" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>
                      {[30, 83, 136].map((y, index) => (
                        <g key={y}>
                          <line x1="42" x2="342" y1={y} y2={y} className="admin-chart-gridline" />
                          <text x="30" y={y + 3} textAnchor="end" className="admin-chart-axis-label">
                            {[adminChartMax, Math.ceil(adminChartMax / 2), 0][index]}
                          </text>
                        </g>
                      ))}
                                            <g key={adminChartSignature} className="admin-chart-animated">
                        <path d={registeredChartArea} fill="url(#admin-chart-fill)" className="admin-chart-area" />
                        <path d={registeredLinePath} pathLength={1} className="admin-chart-registered-line admin-chart-draw" />
                        <path d={cbtLinePath} className="admin-chart-attempt-line" />
                        {adminForceAnalytics.map((force, index) => (
                          <g key={force.forceId}>
                            {index === adminForceAnalytics.length - 1 && (
                              <>
                                <circle cx={adminChartXs[index]} cy={adminChartY(force.registeredStudents)} r="3.5" className="admin-chart-pulse admin-chart-pulse-registered" />
                                <circle cx={adminChartXs[index]} cy={adminChartY(force.cbtAttempts)} r="3.5" className="admin-chart-pulse admin-chart-pulse-attempt" />
                              </>
                            )}
                            <circle cx={adminChartXs[index]} cy={adminChartY(force.registeredStudents)} r="3.5" className="admin-chart-registered-point" />
                            <circle cx={adminChartXs[index]} cy={adminChartY(force.cbtAttempts)} r="3.5" className="admin-chart-attempt-point" />
                            <text x={adminChartXs[index]} y={adminChartY(force.registeredStudents) - 9} textAnchor="middle" className="admin-chart-value-label">
                              {force.registeredStudents}
                            </text>
                            <text x={adminChartXs[index]} y={adminChartY(force.cbtAttempts) + 14} textAnchor="middle" className="admin-chart-value-label">
                              {force.cbtAttempts}
                            </text>
                            <text x={adminChartXs[index]} y="158" textAnchor="middle" className="admin-chart-force-label">
                              {force.forceName}
                            </text>
                          </g>
                        ))}
                      </g>
                    </svg>
                  </div>
                  <div className="admin-average-score">
                    <div
                      className="admin-score-ring"
                      style={{ "--admin-score-angle": `${averageLevelScoreValue * 3.6}deg` }}
                      role="img"
                      aria-label={`Average score ${averageLevelScore}`}
                    >
                      <span>{averageLevelScore}</span>
                    </div>
                    <strong>Average Score</strong>
                    <span>Based on saved level progress</span>
                  </div>
                </div>
              </article>

              <article className="admin-panel admin-actions">
                <div className="admin-panel-heading"><div><span>ADMIN TOOLS</span><h2>Quick Actions</h2></div></div>
                <button type="button" onClick={() => openAdminManagement("vacancies")}><Briefcase /> Add / Edit Vacancies <ArrowRight /></button>
                <button type="button" onClick={() => openAdminManagement("questions")}><Database /> Manage Question Bank <ArrowRight /></button>
                <button type="button" onClick={() => setActiveRoute("cbt")}><ClipboardList /> CBT Simulator <ArrowRight /></button>
                <button type="button" onClick={() => openAdminManagement("medical")}><Activity /> Medical Requirements <ArrowRight /></button>
                <button type="button" onClick={() => openAdminManagement("users")}><Users /> Manage User Accounts <ArrowRight /></button>
                <button type="button" onClick={() => setActiveRoute("admin-progress")}><BarChart3 /> View Progress Reports <ArrowRight /></button>
              </article>

              <article className="admin-panel admin-users-panel">
                <div className="admin-panel-heading">
                  <div><span>USER MANAGEMENT</span><h2>Recent Registrations</h2></div>
                  <button type="button" onClick={() => openAdminManagement("users")}>Manage users <ArrowRight /></button>
                </div>
                <div className="admin-table">
                  {adminRecentStudents.map((user, index) => (
                    <div className="admin-table-row" key={user.id}>
                      <span className={`admin-avatar admin-avatar-${index % 4}`}>{user.name?.charAt(0)?.toUpperCase() || "U"}</span>
                      <div className="admin-user-cell"><strong>{user.name}</strong><span>{user.email}</span></div>
                      <span className="admin-post-cell">{user.postTitle || "Student"}</span>
                      <b className="status-active">Registered</b>
                    </div>
                  ))}
                  {adminRecentStudents.length === 0 && (
                    <p className="admin-manage-empty">Student accounts registered in this browser will appear here.</p>
                  )}
                </div>
              </article>

              <article className="admin-panel admin-activity-panel">
                <div className="admin-panel-heading">
                  <div><span>RECENT ACTIVITY</span><h2>CBT Sessions</h2></div>
                  <button type="button" onClick={() => setActiveRoute("cbt")}>Practice <ArrowRight /></button>
                </div>
                {adminRecentCbtActivities.length ? (
                  <div className="admin-activity-list">
                    {adminRecentCbtActivities.map((activity) => (
                      <div className="admin-activity-row" key={`${activity.forceId}-${activity.postTitle}-${activity.categoryId}-${activity.level}`}>
                        <span className="admin-activity-icon"><Activity /></span>
                        <div>
                          <strong>{activity.completed ? "CBT practice completed" : "CBT practice attempted"}</strong>
                          <span>
                            {FORCES_DATA[activity.forceId]?.name || activity.forceId} • {activity.postTitle}
                          </span>
                          <small>
                            {new Date(activity.completedAt).toLocaleDateString()} • {activity.categoryTitle || "CBT"}
                          </small>
                        </div>
                        <b>{Math.round(Number(activity.percentage) || 0)}%</b>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="admin-activity-empty">CBT sessions will appear here after a practice test is submitted.</p>
                )}
              </article>

              <article className="admin-panel admin-overview">
                <div className="admin-panel-heading">
                  <div><span>CONTENT OVERVIEW</span><h2>Platform snapshot</h2></div>
                  <button type="button" onClick={() => openAdminManagement("questions")}>View details <ArrowRight /></button>
                </div>
                <div className="admin-snapshot-grid">
                  <button type="button" className="admin-snapshot-card" onClick={() => openAdminManagement("questions")}>
                    <Database /><span>Questions<small>{adminSubjectCount} subjects</small></span><strong>{adminQuestionCount.toLocaleString()}</strong>
                  </button>
                  <button type="button" className="admin-snapshot-card" onClick={() => openAdminManagement("vacancies")}>
                    <Briefcase /><span>Vacancies<small>Managed listings</small></span><strong>{managedVacancies.length}</strong>
                  </button>
                  <button type="button" className="admin-snapshot-card" onClick={() => openAdminManagement("medical")}>
                    <Activity /><span>Checklists<small>Medical readiness</small></span><strong>{medicalRequirements.length}</strong>
                  </button>
                  <button type="button" className="admin-snapshot-card" onClick={() => setActiveRoute("admin-progress")}>
                    <CheckCircle2 /><span>Completed levels<small>Saved progress</small></span><strong>{adminPassedLevelCount}</strong>
                  </button>
                </div>
                <p className="admin-snapshot-note">Counts reflect the content and student progress currently available to this dashboard.</p>
              </article>

              <article
                className="admin-panel admin-cta-panel"
                style={{ "--admin-cta-image": `url("${forceConfig.image}")` }}
              >
                <span className="admin-cta-icon"><Award /></span>
                <span className="admin-cta-eyebrow">PREPARE TO SERVE</span>
                <h2>Aim higher.<br />Prepare better.</h2>
                <p>Support candidates with focused practice and clear progress.</p>
                <button type="button" onClick={() => setActiveRoute("cbt")}>
                  Launch CBT practice <ArrowRight />
                </button>
              </article>
            </div>

            <footer className="admin-dashboard-footer">
              <div className="admin-footer-brand">
                <img src={brandLogoImage} alt="" />
                <span><strong>PAK FORCES PREPARATION</strong><small>Prepare • Practice • Excel</small></span>
              </div>
              <nav aria-label="Admin dashboard shortcuts">
                <button type="button" onClick={() => setActiveRoute("admin")}>Dashboard</button>
                <button type="button" onClick={() => openAdminManagement("vacancies")}>Manage Content</button>
                <button type="button" onClick={() => setActiveRoute("home")}>Student Site</button>
                <button type="button" onClick={() => setActiveRoute("cbt")}>CBT Help</button>
              </nav>
            </footer>
          </section>
        )}
        {/* 1. HOME */}
        {activeRoute === "home" && (
          <div className="home-dashboard space-y-5 sm:space-y-6">
            {loginRole === "admin" ? (
              <>
                <div className="home-intro mx-auto max-w-3xl rounded-3xl px-5 py-6 text-center space-y-2.5 sm:px-8 sm:py-7">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-white/10 text-amber-100 border border-amber-200/30">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>NEXT-GEN ISSB &amp; INITIAL TEST PREPARATION</span>
                  </div>
                  <h1 className="home-heading text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                    Select Your Force &amp; Launch Your{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">Command Career</span>
                  </h1>
                  <p className="home-copy-text text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Select a force to review its recruitment posts and preparation details.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  {homeForces.map((f, index) => (
                    <div
                      key={f.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${f.name} details`}
                      onClick={() => openForceDetails(f.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          openForceDetails(f.id);
                        }
                      }}
                      style={{
                        backgroundImage: `linear-gradient(180deg, rgba(3, 10, 12, 0.12), rgba(3, 10, 12, 0.76)), url("${f.image}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                      className={`home-force-card force-card cmd-surface ${f.cardClass} rounded-2xl p-5 flex flex-col justify-between cursor-pointer`}
                    >
                      <div>
                        <div className="mb-4 flex items-center justify-between gap-2">
                          <div className="home-force-logo-frame force-logo-frame flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 p-1.5 shadow-lg">
                            <img src={f.logo} alt={`${f.name} emblem`} className="force-emblem-image force-logo-image h-full w-full rounded-full object-contain" />
                          </div>
                          <span className="home-force-service rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
                            <span className="home-force-service-dot" aria-hidden="true" /> Service 0{index + 1}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold tracking-wide text-white">{f.name}</h3>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {f.posts.slice(0, 4).map((post) => (
                            <span key={post.id} className="home-force-post-chip rounded-full px-2.5 py-1.5 text-[10px] font-semibold">
                              {post.title}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-center text-xs font-extrabold transition ${f.btnClass}`}>
                        View {f.name} Details <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <section className="home-command-grid">
                <article
                  className={`home-command-force home-force-card force-card ${forceConfig.cardClass}`}
                  style={{ "--home-force-image": `url("${forceConfig.image}")` }}
                >
                  <div className="home-command-force-top">
                    <span className="home-force-logo-frame force-logo-frame">
                      <img src={forceConfig.logo} alt={`${forceConfig.name} emblem`} className="force-emblem-image force-logo-image" />
                    </span>
                    <span className="home-force-service"><span className="home-force-service-dot" aria-hidden="true" /> YOUR FORCE</span>
                  </div>
                  <div className="home-command-force-copy">
                    <span className="home-command-kicker">RECRUITMENT &amp; PREPARATION</span>
                    <h1>{forceConfig.name}</h1>
                    <div className="home-command-posts">
                      {[selectedPost, ...forceConfig.posts.filter((post) => post.title !== selectedPost).map((post) => post.title)]
                        .slice(0, 4)
                        .map((postTitle) => (
                          <span key={postTitle}>{postTitle}</span>
                        ))}
                    </div>
                  </div>
                  <button type="button" onClick={() => openForceDetails(selectedForce)} className="home-command-force-action">
                    Explore {forceConfig.name} Posts <ArrowRight className="h-4 w-4" />
                  </button>
                </article>

                <article className="home-command-briefing">
                  <span className="home-command-kicker">COMMAND CENTER &amp; DAILY BRIEFING</span>
                  <h2>
                    Your <span>{forceConfig.name}</span> Recruitment &amp; Preparation
                  </h2>
                  <p className="home-command-description">
                    Aapka account {forceConfig.name} ke liye hai. Yahan apni selected post ki tayari jari rakhein.
                  </p>

                  <div className="home-command-selected-post">
                    <Briefcase className="h-4 w-4" />
                    <strong>{selectedPost}</strong>
                    <span>Your selected post</span>
                  </div>

                  <div className="home-command-briefing-list">
                    <div>
                      <span className="home-briefing-marker"><CheckCircle2 /></span>
                      <p><strong>Qualification</strong><span>{postDetails.qual}</span></p>
                    </div>
                    <div>
                      <span className="home-briefing-marker"><Clock /></span>
                      <p><strong>Age requirement</strong><span>{postDetails.age}</span></p>
                    </div>
                    <div>
                      <span className="home-briefing-marker"><Activity /></span>
                      <p><strong>Selection process</strong><span>{postDetails.stages}</span></p>
                    </div>
                  </div>

                  <div className="home-command-progress">
                    <div className="home-command-progress-heading">
                      <span>5-Level Preparation Progress</span>
                      <strong>{preparationProgress}%</strong>
                    </div>
                    <div className="home-command-progress-track" role="progressbar" aria-label="Preparation progress" aria-valuenow={preparationProgress} aria-valuemin={0} aria-valuemax={100}>
                      <span style={{ width: `${preparationProgress}%` }} />
                    </div>
                    <button type="button" onClick={() => startPostPreparation(selectedPost)}>
                      Resume Practice <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              </section>
            )}

            <div className={`home-feature-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${loginRole !== "admin" ? "home-feature-grid-command" : ""}`}>
              <div
                onClick={() => setActiveRoute("vacancies")}
                className={`home-feature-card feature-vacancies cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between ${loginRole !== "admin" ? "home-feature-card-command" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Live Vacancy Radar
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      Live
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Instant alerts &amp; post-wise eligibility criteria.
                  </p>
                </div>
                <div className="mt-2.5 text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-1">
                  <span>Open</span>
                  <span className="cmd-arrow">→</span>
                </div>
              </div>

              <div
                onClick={() => setActiveRoute("cbt")}
                className={`home-feature-card feature-cbt cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between ${loginRole !== "admin" ? "home-feature-card-command" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                      Real CBT Simulator
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300">
                      Timed
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Verbal, Non-Verbal &amp; Academic MCQs with timer.
                  </p>
                </div>
                <div className="mt-2.5 text-[11px] font-extrabold text-sky-600 dark:text-sky-400 flex items-center justify-end gap-1">
                  <span>Start</span>
                  <span className="cmd-arrow">→</span>
                </div>
              </div>

              <div
                onClick={() => setActiveRoute("levels")}
                className={`home-feature-card feature-levels cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between ${loginRole !== "admin" ? "home-feature-card-command" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      5-Level MCQ Bank
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400/20 text-amber-800 dark:text-amber-300">
                      {getLevelQuestionCount()}/Lvl
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Locked progression with saved level score.
                  </p>
                </div>
                <div className="mt-2.5 text-[11px] font-extrabold text-amber-600 dark:text-amber-400 flex items-center justify-end gap-1">
                  <span>Practice</span>
                  <span className="cmd-arrow">→</span>
                </div>
              </div>

              <div
                onClick={() => setActiveRoute("medical")}
                className={`home-feature-card feature-medical cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between ${loginRole !== "admin" ? "home-feature-card-command" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Physical &amp; BMI Lab
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      BMI {bmi}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Height/Weight medical standard &amp; fitness check.
                  </p>
                </div>
                <div className="mt-2.5 text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-1">
                  <span>Check</span>
                  <span className="cmd-arrow">→</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeRoute === "force-details" && (
          <div className="space-y-5">
            <section className="home-intro mx-auto max-w-4xl rounded-3xl p-5 text-center sm:p-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-100">
                <ShieldCheck className="h-3.5 w-3.5" /> Force recruitment details
              </span>
              <h1 className="home-heading mt-3 text-2xl font-extrabold sm:text-3xl">{forceConfig.name}</h1>
              <p className="home-copy-text mx-auto mt-2 max-w-2xl text-xs leading-relaxed sm:text-sm">
                {forceConfig.subtitle}
              </p>
              <p className="mt-3 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                Current preparation post: {selectedPost}
              </p>
            </section>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {forceConfig.posts.map((post) => {
                const isSelectedPost = post.title === selectedPost;
                return (
                  <article
                    key={post.id}
                    className={`cmd-surface rounded-2xl p-4 sm:p-5 ${isSelectedPost ? "ring-2 ring-emerald-500/70" : ""}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h2 className="text-base font-extrabold">{post.title}</h2>
                      {isSelectedPost && (
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                          Selected for preparation
                        </span>
                      )}
                    </div>
                    <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="font-extrabold text-emerald-700 dark:text-emerald-300">Qualification</dt>
                        <dd className="mt-1 text-slate-600 dark:text-slate-300">{post.qual}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-emerald-700 dark:text-emerald-300">Age</dt>
                        <dd className="mt-1 text-slate-600 dark:text-slate-300">{post.age}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-emerald-700 dark:text-emerald-300">Height / physical criteria</dt>
                        <dd className="mt-1 text-slate-600 dark:text-slate-300">{post.height}</dd>
                      </div>
                      <div>
                        <dt className="font-extrabold text-emerald-700 dark:text-emerald-300">Selection process</dt>
                        <dd className="mt-1 text-slate-600 dark:text-slate-300">{post.stages}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => startPostPreparation(post.title)}
                      className={`mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-extrabold ${forceConfig.btnClass}`}
                    >
                      Start preparation <ArrowRight className="h-4 w-4" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* SESSION RESTORE SPLASH */}
        {authRestoring && (
          <div className="session-restoring" role="status" aria-live="polite">
              <div className="session-restoring-spinner" />
          </div>
        )}

        {/* 2. SPLIT FORCE LOGIN PAGE */}
        {activeRoute === "login" && !authRestoring && (
          <div className={`login-screen login-screen-${selectedForce}`}>
            <div
              className="login-showcase"
              style={{
                "--login-force-image": `url("${forceConfig.image}")`,
              }}
            >
              <div className="login-showcase-shade" />
              <div className="login-showcase-content">
                <span className="login-brand-pill">
                  <span className="login-brand-mark" aria-hidden="true">
                    <img src={forceConfig.logo} alt={`${forceConfig.name} emblem`} className="force-emblem-image" />
                  </span>
                  PAK FORCES COMMAND
                </span>
                <div className="login-showcase-copy">
                  <h2>
                    <span className="login-force-name">{forceConfig.name}</span>
                    <br />
                    <span>Candidate Portal</span>
                  </h2>
                  <p>{forceConfig.subtitle}</p>
                  <div className="login-feature-list">
                    <div><Clock /><span>CBT Exam Simulator</span></div>
                    <div><Layers /><span>5-Level Progression</span></div>
                    <div><Activity /><span>Eligibility &amp; BMI Check</span></div>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="login-form">
              {loginRole !== "admin" && (
                <div className="login-auth-toggle" aria-label="Choose login or signup">
                  <button
                    type="button"
                    className={loginMode === "login" ? "active" : ""}
                    onClick={() => setLoginMode("login")}
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    className={loginMode === "signup" ? "active" : ""}
                    onClick={() => setLoginMode("signup")}
                  >
                    Sign Up / Register
                  </button>
                </div>
              )}
              {loginRole !== "admin" && loginMode === "signup" && (
                <button
                  type="button"
                  onClick={() => setLoginMode(loginMode === "login" ? "signup" : "login")}
                  className="login-switch-copy"
                >
                  {loginMode === "login"
                    ? "Don't have an account? Sign Up"
                    : "Already have an account? Log In"}
                </button>
              )}
              {showForceTabs && loginRole !== "admin" && (
                <div className="grid grid-cols-3 gap-2" aria-label="Select force">
                  {[
                    ["army", "Army"],
                    ["navy", "Navy"],
                    ["airforce", "Air Force"],
                  ].map(([forceId, label]) => (
                    <button
                      key={forceId}
                      type="button"
                      aria-pressed={selectedForce === forceId}
                      onClick={() => switchLoginForce(forceId)}
                      className={`login-force-tab flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-extrabold transition ${
                        selectedForce === forceId
                          ? forceId === "army"
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : forceId === "navy"
                              ? "border-sky-500 bg-sky-500 text-white"
                              : "border-amber-400 bg-amber-400 text-slate-950"
                          : "border-slate-300 bg-slate-100 text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                      }`}
                    >
                      <img
                        src={FORCES_DATA[forceId].logo}
                        alt=""
                        className="force-emblem-image h-7 w-7 shrink-0 rounded-full bg-white object-contain p-1"
                      />
                      {label}
                    </button>
                  ))}
                </div>
              )}
              <div className="login-form-heading text-center">
                <div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-[0.18em] ${forceConfig.accentText}`}>
                    {loginRole === "admin" ? "Administrator access" : "Candidate access"}
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold">
                    {loginRole !== "admin" && loginMode === "signup" ? "Create your profile" : "Welcome back"}
                  </h3>
                </div>
              </div>
              <p className="text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {loginRole === "admin"
                  ? "Manage users, vacancies, question banks and platform activity."
                  : loginMode === "signup"
                    ? `Your account will be linked to ${loginPost} in ${forceConfig.name}.`
                    : `Sign in to your ${forceConfig.name} account to continue.`}
              </p>
              <p className="text-center text-[10px] text-slate-500 dark:text-slate-400">
                Secure sign-in is connected. Administrator permissions are granted by the server.
              </p>

              <div className="login-fields grid grid-cols-1 gap-3">
                {loginRole !== "admin" && loginMode === "signup" && (
                  <label className="block text-xs font-bold">
                    Candidate name
                    <span className="login-input-wrap">
                      <UserRound />
                      <input
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Enter your name"
                        value={loginName}
                        onChange={(e) => setLoginName(e.target.value)}
                      />
                    </span>
                  </label>
                )}
                <label className="block text-xs font-bold">
                  Email address
                  <span className="login-input-wrap">
                    <Mail />
                    <input
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="cadet@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </span>
                </label>
                <label className="block text-xs font-bold login-password-label">
                  <span>
                    Password
                    {loginMode === "login" && (
                      <button
                        type="button"
                        onClick={() => toast("Password reset will be available after backend authentication is connected.", { type: "info" })}
                      >
                        Forgot Password?
                      </button>
                    )}
                  </span>
                  <span className="login-input-wrap">
                    <Lock />
                    <input
                      type={showLoginPassword ? "text" : "password"}
                      autoComplete={loginRole !== "admin" && loginMode === "signup" ? "new-password" : "current-password"}
                      required
                      placeholder="Enter your password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="login-password-toggle"
                      aria-label={showLoginPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowLoginPassword((previous) => !previous)}
                    >
                      {showLoginPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={authSubmitting || authRestoring}
                className={`login-submit w-full py-3 rounded-xl font-extrabold text-xs cursor-pointer transition ${forceConfig.btnClass}`}
              >
                {authRestoring
                  ? "Checking session..."
                  : authSubmitting
                    ? "Please wait..."
                    : loginRole === "admin"
                  ? "Open Admin Dashboard"
                  : loginMode === "signup"
                    ? "Create profile & continue"
                    : "Login & continue"} →
              </button>
              <div className="login-role-divider">
                <span />
                <b>OR QUICK ACCESS AS</b>
                <span />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1" aria-label="Select account role">
                <button
                  type="button"
                  onClick={() => setLoginRole("student")}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-extrabold transition ${
                    loginRole === "student"
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-slate-300 bg-slate-100 text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                  }`}
                >
                  As a Student
                </button>
                <button
                  type="button"
                  onClick={() => { setLoginRole("admin"); setLoginMode("login"); }}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-extrabold transition ${
                    loginRole === "admin"
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-slate-300 bg-slate-100 text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                  }`}
                >
                  As an Admin
                </button>
              </div>
              <p className="text-center text-[10px] text-slate-500 dark:text-slate-400">
                The role buttons do not grant server permissions.
              </p>
            </form>
          </div>
        )}

        {/* 3. COMMAND AREA: SELF-PACED 5-LEVEL QUESTION BANK */}
        {activeRoute === "levels" && (
          questionBankLoading ? (
            <p className="admin-manage-empty" role="status">Loading subject question banks from the server...</p>
          ) : questionBankError ? (
            <section className="cmd-surface rounded-2xl p-5" role="alert">
              <p>Question banks could not be loaded: {questionBankError}</p>
              <button type="button" className="admin-edit-button mt-3" onClick={refreshQuestionBanks}>
                <RotateCcw /> Retry
              </button>
            </section>
          ) : (
          <div className="space-y-5">
            <div className={`rounded-2xl p-6 bg-gradient-to-r ${forceConfig.bannerClass} flex flex-wrap items-center justify-between gap-4`}>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider opacity-90">
                  {forceConfig.commandTitle} {cadetName ? `• CADET ${cadetName.toUpperCase()}` : ""}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
                  {selectedPost} — Command Prep Area
                </h2>
                <div className="mt-2 space-y-1 text-xs opacity-90">
                  <p><strong>Eligibility criteria:</strong> {postDetails.qual}</p>
                  <p><strong>Age:</strong> {postDetails.age} • <strong>Height:</strong> {postDetails.height}</p>
                  <p><strong>Selection:</strong> {postDetails.stages}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubjectFilter("All");
                    setPageIdx(0);
                    setActiveRoute(loginRole === "admin" ? "admin" : "home");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-black/15 px-3.5 py-2.5 text-xs font-extrabold text-white transition hover:bg-black/25"
                >
                  <ArrowLeft className="h-4 w-4" /> {loginRole === "admin" ? "Back to Admin Dashboard" : "Back to Forces"}
                </button>
                <span className="self-start px-3 py-2 rounded-xl bg-black/25 border border-white/20 text-xs font-extrabold">
                  {Object.keys(selectedAnswers).length}/{getLevelQuestionCount()} answered
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {LEVELS.map((lvl) => {
                const isUnlocked = lvl <= currentProgress.unlockedLevel;
                const isDone = currentProgress.completedLevels.includes(lvl);
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      if (!isUnlocked) {
                        setLockNotice(
                          `Security Lock: Level ${lvl} abhi locked hai! Pehle Level ${currentProgress.unlockedLevel} pass (≥60%) karein.`
                        );
                        return;
                      }
                      setLockNotice("");
                      setActiveLevel(lvl);
                      setPageIdx(0);
                      setSelectedAnswers({});
                      setLatestProgressReport(null);
                    }}
                    className={`cmd-surface rounded-xl p-3.5 text-left cursor-pointer ${
                      activeLevel === lvl ? "ring-2 ring-emerald-500" : ""
                    } ${!isUnlocked ? "opacity-65" : ""}`}
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span>Level {lvl}</span>
                      {isUnlocked ? (
                        <Unlock className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Lock className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {isDone
                        ? `Passed (${currentProgress.scores[lvl]}%)`
                        : isUnlocked
                        ? `Unlocked • ${getLevelQuestionCount()} MCQs`
                        : "Locked"}
                    </div>
                  </button>
                );
              })}
            </div>

            {lockNotice && (
              <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-800 dark:text-amber-300">
                {lockNotice}
              </div>
            )}

            {latestProgressReport?.forceName === forceConfig.name &&
              latestProgressReport?.postTitle === selectedPost && (
                <div className={`rounded-2xl border p-4 sm:p-5 ${latestProgressReport.passed ? "border-emerald-500/30 bg-emerald-500/10" : "border-amber-500/30 bg-amber-500/10"}`}>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-300">
                        Level {latestProgressReport.level} session saved
                      </span>
                      <h3 className="mt-1 text-base font-extrabold">
                        {latestProgressReport.attempted < latestProgressReport.totalCount
                          ? "Keep going — choose another subject"
                          : latestProgressReport.passed
                            ? "Level passed — next level unlocked"
                            : "Level complete — 60% is needed to unlock the next one"}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {latestProgressReport.scorePct}% accuracy • {latestProgressReport.correctCount} correct • {latestProgressReport.incorrectCount} incorrect • {latestProgressReport.attempted}/{latestProgressReport.totalCount} questions answered
                      </p>
                    </div>
                    {latestProgressReport.passed ? (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveLevel(latestProgressReport.unlockedLevel);
                          setPageIdx(0);
                          setSelectedAnswers({});
                          setSubjectFilter("All");
                          setLatestProgressReport(null);
                        }}
                        className={`rounded-xl px-4 py-2.5 text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                      >
                        Continue to Level {latestProgressReport.unlockedLevel} →
                      </button>
                    ) : latestProgressReport.attempted < latestProgressReport.totalCount ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSubjectFilter("All");
                          setPageIdx(0);
                        }}
                        className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white dark:bg-white dark:text-slate-900"
                      >
                        Choose a subject
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAnswers({});
                          setPageIdx(0);
                          setSubjectFilter("All");
                          setLatestProgressReport(null);
                        }}
                        className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white dark:bg-white dark:text-slate-900"
                      >
                        Retry Level {activeLevel}
                      </button>
                    )}
                  </div>
                </div>
              )}

            <div className="cmd-surface rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {["All", ...studentSubjects].map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => {
                        setSubjectFilter(sub);
                        setPageIdx(0);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        subjectFilter === sub ? forceConfig.btnClass : "bg-slate-100 dark:bg-white/10"
                      }`}
                    >
                      {sub} {sub === "All" ? `(${questionBank.length})` : `(${getSubjectQuestionCount(sub)})`}
                    </button>
                  ))}
                </div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {subjectFilter === "All" ? (
                    <span>
                      Choose a subject • Physics, {isFmtPost(selectedForce, selectedPost) ? "Biology" : "Mathematics"}, English 200 • others 100
                    </span>
                  ) : (
                    <>
                      <span>{filteredQuestions.length} MCQs • Level {activeLevel}</span>
                      <span className="block mt-1">
                        Showing {pageIdx * PER_PAGE + 1}–
                        {Math.min((pageIdx + 1) * PER_PAGE, filteredQuestions.length)} of {filteredQuestions.length}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {subjectFilter === "All" ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {studentSubjects.map((subject, index) => {
                    const subjectQuestions = questionBank.filter((question) => question.subject === subject);
                    const attempted = subjectQuestions.filter((question) =>
                      Object.prototype.hasOwnProperty.call(selectedAnswers, question.id)
                    ).length;
                    return (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => {
                          setSubjectFilter(subject);
                          setPageIdx(0);
                        }}
                        className="cmd-surface subject-picker rounded-2xl p-4 text-left cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold ${forceConfig.badgeClass}`}>
                            0{index + 1}
                          </span>
                          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            {attempted}/{getSubjectQuestionCount(subject)} attempted
                          </span>
                        </div>
                        <h3 className="mt-3 text-sm font-extrabold">{subject}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {SUBJECT_DESCRIPTIONS[subject]}
                        </p>
                        <span className={`mt-3 inline-flex items-center gap-1 text-xs font-extrabold ${forceConfig.accentText}`}>
                          Start {getSubjectQuestionCount(subject)} questions <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSubjectFilter("All");
                          setPageIdx(0);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-200 px-3 py-1.5 text-[11px] font-extrabold text-slate-700 transition hover:bg-slate-300 dark:bg-white/10 dark:text-slate-200"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" /> Back to subject cards
                      </button>
                      <span className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${forceConfig.badgeClass}`}>
                        {subjectFilter} • {getSubjectQuestionCount(subjectFilter)} MCQs
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {currentQuestions.map((q) => (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl border space-y-2.5 ${
                          selectedAnswers[q.id] === undefined
                            ? "bg-slate-50 dark:bg-black/30 border-slate-200 dark:border-white/10"
                            : selectedAnswers[q.id] === q.correctAnswer
                              ? "bg-emerald-500/5 border-emerald-500"
                              : "bg-red-500/5 border-red-500"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                            Question {q.number} / {
                              getSubjectQuestionCount(subjectFilter)
                            }
                          </span>
                        </div>
                        <p className={`text-xs sm:text-sm font-bold ${
                          selectedAnswers[q.id] === undefined
                            ? ""
                            : selectedAnswers[q.id] === q.correctAnswer
                              ? "text-emerald-700 dark:text-emerald-300"
                              : "text-red-700 dark:text-red-300"
                        }`}>{q.question}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, idx) => {
                            const chosen = selectedAnswers[q.id] === idx;
                            const hasAnswered = selectedAnswers[q.id] !== undefined;
                            const isCorrectOption = idx === q.correctAnswer;
                            const isWrongSelection = chosen && hasAnswered && !isCorrectOption;
                            const showCorrectAnswer = hasAnswered && isCorrectOption;
                            return (
                              <button
                                key={idx}
                                type="button"
                                aria-pressed={chosen}
                                onClick={() => {
                                  setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }));
                                  setLatestProgressReport(null);
                                }}
                                className={`p-2.5 rounded-lg text-left text-xs border flex items-center justify-between cursor-pointer ${
                                  showCorrectAnswer
                                    ? "bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold"
                                    : isWrongSelection
                                      ? "bg-red-500/15 border-red-500 text-red-800 dark:text-red-200 font-bold"
                                      : "bg-white dark:bg-black/25 border-slate-200 dark:border-white/10"
                                }`}
                              >
                                <span>
                                  <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                                </span>
                                {showCorrectAnswer && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                                {isWrongSelection && <XCircle className="w-4 h-4 text-red-500" />}
                              </button>
                            );
                          })}
                        </div>
                        {selectedAnswers[q.id] !== undefined && (
                          <p className={`text-[11px] font-bold ${
                            selectedAnswers[q.id] === q.correctAnswer
                              ? "text-emerald-700 dark:text-emerald-300"
                              : "text-red-700 dark:text-red-300"
                          }`} role="status" aria-live="polite">
                            {selectedAnswers[q.id] === q.correctAnswer
                              ? "Correct"
                              : `Incorrect • Correct answer: ${String.fromCharCode(65 + q.correctAnswer)}`}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={pageIdx === 0}
                        onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 font-bold disabled:opacity-40 cursor-pointer"
                      >
                        ← Prev 10
                      </button>
                      <span className="font-bold">Page {pageIdx + 1} of {totalPages}</span>
                      <button
                        type="button"
                        disabled={pageIdx >= totalPages - 1}
                        onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 font-bold disabled:opacity-40 cursor-pointer"
                      >
                        Next 10 →
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAnswers({});
                          setLatestProgressReport(null);
                          setPageIdx(0);
                        }}
                        className="px-4 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 font-extrabold cursor-pointer"
                      >
                        <RotateCcw className="inline h-3.5 w-3.5 mr-1" />
                        Refresh level
                      </button>
                      <button
                        type="button"
                        onClick={finalizeLevelSession}
                        className={`px-4 py-1.5 rounded-lg font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          )
        )}

        {activeRoute === "admin-progress" && loginRole === "admin" && (
          <section className="admin-management admin-progress-page">
            <header className="admin-management-heading">
              <span>PREPARATION ANALYTICS • LOCAL DATA</span>
              <h1>Student Progress Reports</h1>
              <p>Review saved level scores by force and post. Demo progress is shared by this browser, not linked to individual accounts.</p>
            </header>

            <div className="admin-progress-summary">
              <article><span>Tracked force &amp; post records</span><strong>{adminProgressRows.length}</strong></article>
              <article><span>Levels passed</span><strong>{adminPassedLevelCount}</strong></article>
              <article><span>Average best score</span><strong>{averageLevelScore}</strong></article>
            </div>

            <section className="admin-management-panel">
              <div className="admin-management-panel-title">
                <div><span>LEVEL PERFORMANCE</span><h2>Progress by force and post</h2></div>
                <b>{adminProgressRows.length} records</b>
              </div>
              {adminProgressRows.length ? (
                <div className="admin-progress-table">
                  <div className="admin-progress-table-row admin-progress-table-head">
                    <span>Force &amp; post</span><span>Passed</span><span>Unlocked</span><span>Avg. score</span>
                  </div>
                  {adminProgressRows.map((row) => (
                    <div className="admin-progress-table-row" key={row.key}>
                      <div className="admin-progress-force">
                        <img src={FORCES_DATA[row.forceId].logo} alt="" />
                        <span><strong>{row.forceName}</strong><small>{row.postTitle}</small></span>
                      </div>
                      <span>{row.completedLevels}</span>
                      <span>Level {row.unlockedLevel}</span>
                      <strong>{row.averageScore === null ? "—" : `${row.averageScore}%`}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="admin-manage-empty">No completed level scores are saved yet. Student practice results from this browser will appear here.</p>
              )}
            </section>

            <p className="admin-demo-note"><ShieldCheck /> Demo analytics are stored locally and are not user-specific. Connect a backend before using these reports for real student records.</p>
          </section>
        )}

        {/* 4. AUTOMATIC PROGRESS PAGE AFTER COMPLETION */}
        {activeRoute === "progress" && (
          <div className="cmd-surface rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
              <div>
                <span className={`text-xs font-extrabold uppercase ${forceConfig.accentText}`}>
                  {(latestProgressReport?.forceName || forceConfig.name)} •{" "}
                  {latestProgressReport?.postTitle || selectedPost}
                </span>
                <h2 className="text-2xl font-extrabold mt-1 flex items-center gap-2">
                  <Award className="w-6 h-6 text-amber-500" />
                  Level {latestProgressReport?.level || activeLevel} Progress Report
                </h2>
              </div>

              {latestProgressReport?.passed ? (
                <span className="px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> PASSED (≥ 60%)
                </span>
              ) : (
                <span className="px-4 py-1.5 rounded-full bg-red-500/15 text-red-700 dark:text-red-300 text-xs font-extrabold flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" /> NEEDS ≥ 60% TO UNLOCK NEXT
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Score</div>
                <div className="text-3xl font-extrabold mt-1">
                  {latestProgressReport?.scorePct ?? 0}%
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Correct</div>
                <div className="text-3xl font-extrabold mt-1 text-emerald-600 dark:text-emerald-400">
                  {latestProgressReport?.correctCount ?? 0}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Incorrect</div>
                <div className="text-3xl font-extrabold mt-1 text-red-600 dark:text-red-400">
                  {latestProgressReport?.incorrectCount ?? 0}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Attempted</div>
                <div className="text-3xl font-extrabold mt-1">
                  {latestProgressReport?.attempted ?? 0} / {latestProgressReport?.totalCount ?? getLevelQuestionCount()}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Unlocked Level</div>
                <div className="text-3xl font-extrabold mt-1 text-emerald-600 dark:text-emerald-400">
                  Level {latestProgressReport?.unlockedLevel || currentProgress.unlockedLevel}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const targetLvl = latestProgressReport?.passed
                    ? latestProgressReport.unlockedLevel
                    : activeLevel;
                  setActiveLevel(targetLvl);
                  setPageIdx(0);
                  setSelectedAnswers({});
                  setActiveRoute("levels");
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                {latestProgressReport?.passed ? (
                  <>
                    <span>
                      Start Level {latestProgressReport.unlockedLevel}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>Retry Level {activeLevel}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveRoute(loginRole === "admin" ? "admin" : "home")}
                className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-white/10 font-bold text-xs cursor-pointer"
              >
                {loginRole === "admin" ? "Back to Admin Dashboard" : "Back to Home"}
              </button>
            </div>
          </div>
        )}

        {/* 5. LIVE VACANCIES PAGE */}
        {activeRoute === "vacancies" && (
          <div className="space-y-5">
            {selectedVacancyForce === "ALL" ? (
              <>
                <div className="vacancy-heading cmd-surface mx-auto w-full max-w-4xl rounded-3xl p-5 text-center sm:p-7">
                  <span className="vacancy-heading-kicker inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                    <Sparkles className="h-3.5 w-3.5" /> Official Recruitment &amp; Preparation Portal <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Explore Careers Across <span className="vacancy-heading-highlight">Pakistan Forces</span>
                  </h2>
                  <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-sm">
                    Select a service branch below to view open vacancies and start your test preparation.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <span className="vacancy-heading-stat vacancy-stat-forces"><Layers className="h-3.5 w-3.5" /> 3 Armed Forces</span>
                    <span className="vacancy-heading-stat vacancy-stat-updated"><Clock className="h-3.5 w-3.5" /> Updated 2026 Vacancies</span>
                    <span className="vacancy-heading-stat vacancy-stat-cbt"><Briefcase className="h-3.5 w-3.5" /> CBT Mock Tests</span>
                  </div>
                </div>
                {!isLoggedIn && (
                  <button
                    type="button"
                    onClick={() => setActiveRoute("login")}
                    className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-extrabold dark:border-white/15"
                  >
                    <ArrowLeft className="mr-1 inline h-4 w-4" /> Back to sign in
                  </button>
                )}

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {["army", "navy", "airforce"].map((forceId, index) => {
                    const force = FORCES_DATA[forceId];
                    return (
                      <motion.button
                        key={force.id}
                        type="button"
                          initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
                        onClick={() => setSelectedVacancyForce(force.id.toUpperCase())}
                        aria-label={`Show ${force.name} live vacancies`}
                        aria-pressed={selectedVacancyForce === force.id.toUpperCase()}
                        className={`vacancy-force-card force-card cmd-surface ${force.cardClass} rounded-2xl text-left cursor-pointer`}
                      >
                        <span
                          className="vacancy-card-photo"
                          style={{ backgroundImage: `url("${force.image}")` }}
                          aria-hidden="true"
                        />
                        <span className="vacancy-card-overlay" aria-hidden="true" />
                        <span className="vacancy-card-number" aria-hidden="true">0{index + 1}</span>
                        <span className="vacancy-card-logo">
                          <img src={force.logo} alt="" className="force-emblem-image h-full w-full object-contain" />
                        </span>
                        <div className="vacancy-card-content">
                          <h3 className="vacancy-card-title text-xl font-extrabold">{force.name}</h3>
                          <div className="vacancy-card-posts">
                            {force.posts.slice(0, 4).map((post) => (
                              <span
                                key={post.id}
                                title={post.title}
                                className="vacancy-card-post-chip rounded-full px-2.5 py-1.5 text-[10px] font-semibold"
                              >
                                {post.title.replace(/\s*\([^)]*\)/g, "").trim()}
                              </span>
                            ))}
                          </div>
                          <span className={`vacancy-card-action mt-auto flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-extrabold transition ${force.btnClass}`}>
                            View {force.name} Vacancies <ArrowRight className="h-4 w-4" />
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </>
            ) : null}

            {selectedVacancyForce !== "ALL" && (
              <div className="vacancy-heading cmd-surface mx-auto w-full max-w-4xl rounded-3xl p-5 text-center sm:p-7">
                <span className="vacancy-heading-kicker inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5" /> Official recruitment listings
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {FORCES_DATA[selectedVacancyForce.toLowerCase()]?.name || selectedVacancyForce} Live Vacancies
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-sm">
                  View approved listings and apply through the official recruitment website.
                </p>
              </div>
            )}

            {selectedVacancyForce !== "ALL" && (
              <section className="admin-managed-vacancies live-vacancy-section">
              <div className="admin-vacancy-list-heading">
                <div><span>SERVER-SYNCED OFFICIAL LISTINGS</span><h3>Approved live vacancies</h3></div>
                <div className="flex items-center gap-3">
                  <b>{visibleLiveVacancies.length} listings</b>
                  <button
                    type="button"
                    onClick={refreshLiveVacancies}
                    disabled={liveVacanciesLoading}
                    aria-label="Refresh live vacancies"
                    className="rounded-lg border border-slate-300 p-2 disabled:opacity-50 dark:border-white/15"
                  >
                    <RotateCcw className={`h-4 w-4 ${liveVacanciesLoading ? "animate-spin" : ""}`} />
                  </button>
                </div>
              </div>
              {liveVacanciesError ? (
                <p className="admin-manage-empty" role="alert">
                  Live vacancies could not be loaded: {liveVacanciesError}
                </p>
              ) : liveVacanciesLoading ? (
                <p className="admin-manage-empty">Loading approved live vacancies...</p>
              ) : visibleLiveVacancies.length ? (
                <div className="admin-vacancy-grid">
                  {visibleLiveVacancies.map((vacancy) => {
                    const forceId = String(vacancy.force || "").toLowerCase();
                    const forceName = FORCES_DATA[forceId]?.name || vacancy.force;
                    const forceImage = FORCES_DATA[forceId]?.image;
                    const deadline = getVacancyDeadline(vacancy);
                    const daysLeft = deadline ? getVacancyDaysLeft(deadline) : null;
                    const deadlinePassed = daysLeft !== null && daysLeft < 0;
                    return (
                      <article
                        key={vacancy._id || vacancy.id}
                        className={`admin-vacancy-card live-vacancy-card live-vacancy-${forceId}`}
                        style={{ "--live-vacancy-image": forceImage ? `url("${forceImage}")` : "none" }}
                      >
                        <div className="live-vacancy-card-top">
                          <span className={`admin-vacancy-force admin-vacancy-${forceId}`}>
                            {forceName}
                          </span>
                          <span className={`live-vacancy-status${deadlinePassed ? " is-expired" : ""}`}>
                            <span aria-hidden="true" />
                            {deadlinePassed ? "Deadline passed" : "Active"}
                          </span>
                        </div>
                        <h4 dir="auto">{formatVacancyTitle(vacancy.title)}</h4>
                        <div className="live-vacancy-countdown">
                          <Clock aria-hidden="true" />
                          <span>
                            {daysLeft === null
                              ? "Days left: check official notice"
                              : daysLeft < 0
                                ? `${Math.abs(daysLeft)} days past deadline`
                                : daysLeft === 0
                                  ? "Last day today"
                                  : `${daysLeft} days left`}
                          </span>
                        </div>
                        <p>
                          <span className="live-vacancy-detail-label">Eligibility</span>
                          {vacancy.eligibility || "Check the official recruitment notice."}
                        </p>
                        <div className="live-vacancy-date">
                          <span><CalendarDays aria-hidden="true" /> Last date</span>
                          <strong>{formatVacancyDate(deadline || vacancy.lastDate)}</strong>
                        </div>
                        {vacancy.sourceUrl && (
                          <a
                            className="vacancy-apply-now-link"
                            href={vacancy.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Apply Now <ArrowRight />
                          </a>
                        )}
                      </article>
                    );
                  })}
                </div>
              ) : (
                <p className="admin-manage-empty">
                  {selectedVacancyForce === "ALL"
                    ? "No approved active vacancies are available. Newly scraped listings appear here after admin review."
                    : `No approved active ${FORCES_DATA[selectedVacancyForce.toLowerCase()]?.name || selectedVacancyForce} vacancies are available.`}
                </p>
              )}
            </section>
            )}
          </div>
        )}

        {/* 6. CBT SIMULATOR */}
        {activeRoute === "cbt" && (
          questionBankLoading ? (
            <p className="admin-manage-empty" role="status">Loading CBT question banks from the server...</p>
          ) : questionBankError ? (
            <section className="cmd-surface rounded-2xl p-5" role="alert">
              <p>CBT question banks could not be loaded: {questionBankError}</p>
              <button type="button" className="admin-edit-button mt-3" onClick={refreshQuestionBanks}>
                <RotateCcw /> Retry
              </button>
            </section>
          ) : (
          <div className="space-y-5">
            {selectedCbtCategory && cbtLevel ? (
              <>
            <section className={`exam-hero rounded-2xl bg-gradient-to-r ${forceConfig.bannerClass} p-5 sm:p-7`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full border border-white/20 bg-black/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                    Level {cbtLevel} of {cbtLevelCount} • {selectedCbtCategory.title}
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Level {cbtLevel} practice test</h2>
                  <p className="mt-1 text-xs opacity-90">
                    {forceConfig.name} • {selectedPost} • {cbtLevelQuestions.length} questions • 30 minutes
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {!cbtSubmitted && (
                    <div className={`cbt-timer-panel rounded-2xl border px-4 py-3 text-center ${cbtSecs <= 300 ? "cbt-timer-warning" : ""}`} aria-live="polite">
                      <div className="text-[9px] font-extrabold uppercase tracking-wider opacity-80">Time remaining</div>
                      <div className="cbt-timer-value mt-0.5 font-mono text-2xl font-extrabold">{cbtMinutes}:{cbtSeconds}</div>
                    </div>
                  )}
                  {cbtLevel > 1 && (
                    <button
                      type="button"
                      onClick={() => startCbtLevel(cbtLevel - 1)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-black/15 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-black/25"
                    >
                      <ArrowLeft className="h-4 w-4" /> Previous level
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={returnToCbtLevels}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-black/15 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-black/25"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back to levels
                  </button>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-white/15 bg-black/10 p-2.5"><div className="text-base font-extrabold">{cbtLevelQuestions.length}</div><div className="text-[9px] opacity-80">Questions</div></div>
                <div className="rounded-xl border border-white/15 bg-black/10 p-2.5"><div className="text-base font-extrabold">30 min</div><div className="text-[9px] opacity-80">Time limit</div></div>
                <div className="rounded-xl border border-white/15 bg-black/10 p-2.5"><div className="text-base font-extrabold">{cbtCompletedLevelCount}/{cbtLevelCount}</div><div className="text-[9px] opacity-80">Levels complete</div></div>
              </div>
            </section>

            <section className="cmd-surface rounded-2xl p-4 sm:p-6">
              <div className="mb-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-extrabold">Level progress</span>
                  <span className="font-semibold text-slate-500 dark:text-slate-400">
                    {cbtAttempted} of {cbtLevelQuestions.length} questions attempted
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                  <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${cbtAnsweredPercent}%` }} />
                </div>
              </div>

              {!cbtSubmitted ? (
                <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Question {cbtIdx + 1} of {cbtLevelQuestions.length}</div>
                        <h3 className="mt-1 text-base font-extrabold leading-relaxed">{cbtLevelQuestions[cbtIdx]?.question}</h3>
                      </div>
                      <span className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-extrabold ${forceConfig.badgeClass}`}>{cbtLevelQuestions[cbtIdx]?.subject}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                      <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${((cbtIdx + 1) / cbtLevelQuestions.length) * 100}%` }} />
                    </div>
                    <div className="flex flex-wrap gap-2 text-[10px] font-bold">
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-700 dark:text-emerald-300">{cbtCorrect} correct</span>
                      <span className="rounded-full bg-rose-500/10 px-2.5 py-1 text-rose-700 dark:text-rose-300">{cbtIncorrect} incorrect</span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-white/10 dark:text-slate-300">{cbtLevelQuestions.length - cbtAttempted} unanswered</span>
                    </div>
                    <div className="space-y-2">
                      {cbtLevelQuestions[cbtIdx]?.options.map((option, optionIndex) => {
                        const selected = cbtAnswers[cbtIdx] === optionIndex;
                        const correctOption = optionIndex === cbtLevelQuestions[cbtIdx]?.correctAnswer;
                        const answered = cbtAnswers[cbtIdx] !== undefined;
                        const showCorrect = answered && correctOption;
                        const showIncorrect = answered && selected && !correctOption;
                        return (
                          <button
                            key={optionIndex}
                            type="button"
                            aria-pressed={selected}
                            disabled={answered}
                            onClick={() => handleCbtAnswer(optionIndex)}
                            className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-xs transition cursor-pointer ${
                              showCorrect
                                ? "border-emerald-500 bg-emerald-500/15 font-bold text-emerald-800 dark:text-emerald-200"
                                : showIncorrect
                                ? "border-red-500 bg-red-500/15 font-bold text-red-800 dark:text-red-200"
                                : selected
                                ? "border-emerald-500 bg-emerald-500/10 font-bold"
                                : "border-slate-200 bg-slate-50 hover:border-emerald-400 dark:border-white/10 dark:bg-black/20"
                            }`}
                          >
                            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${
                              showCorrect
                                ? "bg-emerald-600 text-white"
                                : showIncorrect
                                  ? "bg-red-600 text-white"
                                  : selected
                                    ? "bg-emerald-600 text-white"
                                    : "bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                            }`}>{String.fromCharCode(65 + optionIndex)}</span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-t border-slate-200 pt-4 dark:border-white/10">
                      <button
                        type="button"
                        disabled={cbtIdx === 0}
                        onClick={() => {
                          setCbtIdx((index) => Math.max(0, index - 1));
                          setCbtFeedback(null);
                        }}
                        className="rounded-lg bg-slate-100 px-4 py-2.5 text-xs font-bold disabled:opacity-40 dark:bg-white/10"
                      >
                        ← Previous
                      </button>
                      {cbtIdx < cbtLevelQuestions.length - 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            setCbtIdx((index) => index + 1);
                            setCbtFeedback(null);
                          }}
                          className={`rounded-lg px-4 py-2.5 text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                        >
                          Next question →
                        </button>
                      )}
                      <button type="button" onClick={() => completeCbtExam(false)} className="rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white cursor-pointer hover:bg-slate-700 dark:bg-white dark:text-slate-900">
                        Complete level
                      </button>
                    </div>
                  </div>

                  <aside className="rounded-2xl bg-slate-50 p-4 dark:bg-black/20">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold">Question map</h3>
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{cbtAttempted}/{cbtLevelQuestions.length} answered</span>
                    </div>
                    <div className="mt-2 flex gap-3 text-[9px] font-semibold text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-emerald-500" /> Answered</span>
                      <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-slate-300 dark:bg-white/20" /> Unanswered</span>
                    </div>
                    <div className="mt-3 grid max-h-72 grid-cols-5 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-8 xl:grid-cols-5">
                      {cbtLevelQuestions.map((question, index) => {
                        const answered = cbtAnswers[index] !== undefined;
                        const current = index === cbtIdx;
                        const answeredCorrectly =
                          answered && cbtAnswers[index] === question.correctAnswer;
                        return (
                          <button
                            key={question.id}
                            type="button"
                            aria-label={`Go to question ${index + 1}${answered ? ", answered" : ", unanswered"}`}
                            aria-current={current ? "step" : undefined}
                            onClick={() => {
                              setCbtIdx(index);
                              setCbtFeedback(null);
                            }}
                            className={`h-8 rounded-lg border text-[10px] font-bold transition ${
                              current
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : answered
                                  ? answeredCorrectly
                                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
                                    : "border-red-500 bg-red-500/15 text-red-800 dark:text-red-200"
                                  : "border-slate-200 bg-white text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                            }`}
                          >
                            {index + 1}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-3 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">Use the map to revisit questions. Unanswered items are counted as incorrect when the test is submitted.</p>
                  </aside>
                </div>
              ) : (
                <div className="cbt-result-panel mt-5 space-y-5 rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className={`cbt-result-mark ${cbtResult.completed ? "cbt-result-complete" : "cbt-result-incomplete"}`}>
                      {cbtResult.completed
                        ? <CheckCircle2 className="h-8 w-8" />
                        : <Clock className="h-8 w-8" />}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide ${cbtResult.completed ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-800 dark:text-amber-300"}`}>
                        {cbtResult.completed ? "Level completed" : "Level incomplete"}
                      </span>
                      <h3 className="text-xl font-extrabold">
                        {cbtResult.completed ? `Level ${cbtLevel} complete` : "Keep going — you can retry"}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {cbtResult.completed
                          ? cbtLevel < cbtLevelCount
                            ? `Level ${cbtLevel + 1} is now unlocked. Continue when you are ready.`
                            : `All ${cbtLevelCount} levels are complete. Excellent work.`
                          : cbtResult.timeExpired
                            ? `Time is up. You attempted ${cbtResult.attempted} of ${cbtResult.total} questions. Please try again to complete this level.`
                            : `You attempted ${cbtResult.attempted} of ${cbtResult.total} questions. Answer all questions to complete this level and unlock the next one.`}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <div className="cbt-result-stat">
                      <span>Score</span>
                      <strong>{cbtResult.percentage}%</strong>
                      <small>{cbtResult.correct}/{cbtResult.total} correct</small>
                    </div>
                    <div className="cbt-result-stat">
                      <span>Correct</span>
                      <strong>{cbtResult.correct}</strong>
                      <small>questions</small>
                    </div>
                    <div className="cbt-result-stat">
                      <span>Incorrect</span>
                      <strong>{cbtResult.incorrect}</strong>
                      <small>attempted answers</small>
                    </div>
                    <div className="cbt-result-stat">
                      <span>Attempted</span>
                      <strong>{cbtResult.attempted}/{cbtResult.total}</strong>
                      <small>{cbtResult.unanswered} unanswered</small>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-extrabold">Question completion</span>
                      <span className="font-bold text-slate-500 dark:text-slate-400">
                        {Math.round((cbtResult.attempted / cbtResult.total) * 100)}%
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(cbtResult.attempted / cbtResult.total) * 100}%` }} />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-extrabold">Answer review</h4>
                    {cbtLevelQuestions.map((question, index) => {
                      const selectedAnswer = cbtAnswers[index];
                      const isCorrect = selectedAnswer === question.correctAnswer;
                      return (
                        <article
                          key={question.id}
                          className={`rounded-xl border p-4 space-y-2.5 ${
                            isCorrect
                              ? "border-emerald-500 bg-emerald-500/5"
                              : "border-red-500 bg-red-500/5"
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <p className={`text-xs sm:text-sm font-bold ${
                              isCorrect
                                ? "text-emerald-700 dark:text-emerald-300"
                                : "text-red-700 dark:text-red-300"
                            }`}>
                              Q{index + 1}. {question.question}
                            </p>
                            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                              isCorrect
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-red-500/15 text-red-700 dark:text-red-300"
                            }`}>
                              {isCorrect ? "Correct" : selectedAnswer === undefined ? "Unanswered" : "Incorrect"}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {question.options.map((option, optionIndex) => {
                              const isCorrectOption = optionIndex === question.correctAnswer;
                              const isWrongSelection =
                                selectedAnswer === optionIndex && !isCorrectOption;
                              return (
                                <div
                                  key={optionIndex}
                                  className={`rounded-lg border p-2.5 text-xs ${
                                    isCorrectOption
                                      ? "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                                      : isWrongSelection
                                        ? "border-red-500 bg-red-500/10 text-red-800 dark:text-red-200"
                                        : "border-slate-200 bg-white/70 dark:border-white/10 dark:bg-black/20"
                                  }`}
                                >
                                  <strong>{String.fromCharCode(65 + optionIndex)}.</strong> {option}
                                  {isCorrectOption && <span className="ml-2 font-bold">Correct answer</span>}
                                  {isWrongSelection && <span className="ml-2 font-bold">Your answer</span>}
                                </div>
                              );
                            })}
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => startCbtLevel(cbtLevel)}
                      className={`rounded-lg px-4 py-2.5 text-xs font-extrabold ${forceConfig.btnClass}`}
                    >
                      Try level {cbtLevel} again
                    </button>
                    {cbtResult.completed && cbtLevel < cbtLevelCount && (
                      <button
                        type="button"
                        onClick={() => startCbtLevel(cbtLevel + 1)}
                        className="rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-800"
                      >
                        Continue to level {cbtLevel + 1}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={returnToCbtLevels}
                      className="rounded-lg bg-slate-200 px-4 py-2.5 text-xs font-extrabold text-slate-800 dark:bg-white/10 dark:text-white"
                    >
                      Back to levels
                    </button>
                  </div>
                </div>
              )}
            </section>
              </>
            ) : selectedCbtCategory ? (
              <section className="cbt-level-panel cmd-surface rounded-3xl p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      {selectedCbtCategory.title} • progressive practice
                    </span>
                    <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Choose a CBT level</h2>
                    <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Complete all questions within 30 minutes to finish a level and unlock the next one.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={returnToCbtCategories}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold dark:bg-white/10"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back to categories
                  </button>
                </div>

                <div className="cbt-overall-progress mt-6 rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Your progress</span>
                      <div className="mt-1 text-lg font-extrabold">
                        {cbtCompletedLevelCount} of {cbtLevelCount} levels complete
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold">{cbtOverallAttempted} / {cbtQuestions.length} attempted</div>
                      <div className="mt-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        {cbtLevelCount
                          ? Math.round((cbtCompletedLevelCount / cbtLevelCount) * 100)
                          : 0}% level progress
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{
                        width: `${cbtLevelCount
                          ? Math.round((cbtCompletedLevelCount / cbtLevelCount) * 100)
                          : 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {Array.from({ length: cbtLevelCount }, (_, index) => {
                    const level = index + 1;
                    const levelResult = cbtLevelProgress[index];
                    const locked = level > cbtUnlockedLevel;
                    const questionsInLevel = Math.min(
                      CBT_QUESTIONS_PER_LEVEL,
                      cbtQuestions.length - index * CBT_QUESTIONS_PER_LEVEL
                    );
                    return (
                      <button
                        key={level}
                        type="button"
                        disabled={locked}
                        onClick={() => startCbtLevel(level)}
                        className={`cbt-level-card flex min-h-52 flex-col rounded-2xl p-4 text-left transition ${
                          locked ? "cbt-level-locked" : "cbt-level-available"
                        }`}
                        aria-label={`${locked ? "Locked" : "Start"} level ${level}`}
                      >
                        <div className="flex w-full items-start justify-between gap-2">
                          <span className="cbt-level-number">0{level}</span>
                          {locked
                            ? <Lock className="h-4 w-4 text-slate-400" />
                            : levelResult?.completed
                              ? <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                              : <Unlock className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />}
                        </div>
                        <span className="mt-3 text-lg font-extrabold">Level {level}</span>
                        <span className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {questionsInLevel} questions • 30 min
                        </span>
                        {levelResult ? (
                          <span className="mt-3 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
                            Latest: {levelResult.percentage}% • {levelResult.attempted}/{questionsInLevel} attempted • {levelResult.correct} correct • {levelResult.incorrect} incorrect
                          </span>
                        ) : (
                          <span className="mt-3 text-[10px] text-slate-500 dark:text-slate-400">
                            {locked ? "Complete the previous level to unlock" : "Ready to begin"}
                          </span>
                        )}
                        <span className="mt-auto flex items-center justify-between pt-4 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                          {locked ? "Locked" : levelResult?.completed ? "Practice again" : levelResult ? "Try again" : "Start level"}
                          {!locked && <ArrowRight className="h-4 w-4" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : (
              <section className="cbt-category-panel cmd-surface rounded-3xl p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="mx-auto max-w-3xl flex-1 text-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-500/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    <Brain className="h-3.5 w-3.5" /> Computer-based practice
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Choose your CBT test</h2>
                  <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Select a category to access progressive levels for {forceConfig.name} — {selectedPost}.
                  </p>
                  </div>
                  <button
                    type="button"
                    onClick={returnToForces}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold dark:bg-white/10"
                  >
                    <ArrowLeft className="h-4 w-4" /> {loginRole === "admin" ? "Back to Admin Dashboard" : "Back to Forces"}
                  </button>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {CBT_CATEGORIES.map((category, index) => {
                    const postCategory = getCbtCategoryForPost(category, selectedForce, selectedPost);
                    const CategoryIcon = postCategory.icon;
                    const questionCount = getCbtCategoryQuestionCount(postCategory);
                    const levelCount = Math.ceil(questionCount / CBT_QUESTIONS_PER_LEVEL);
                    return (
                      <button
                        key={postCategory.id}
                        type="button"
                        onClick={() => startCbtCategory(postCategory)}
                        aria-label={`Start ${postCategory.title} CBT test`}
                        className="cbt-category-card cmd-surface group flex min-h-full flex-col overflow-hidden rounded-2xl p-3 text-left"
                      >
                        <div
                          className={`cbt-category-art ${postCategory.visualClass}`}
                        >
                          <span className="cbt-art-index">0{index + 1}</span>
                          {postCategory.image ? (
                            <span
                              className="cbt-category-image"
                              style={{ backgroundImage: `url("${postCategory.image}")` }}
                              aria-hidden="true"
                            />
                          ) : (
                            <CategoryIcon className="cbt-category-icon h-14 w-14" strokeWidth={1.5} aria-hidden="true" />
                          )}
                          <span className="cbt-art-caption">CBT PRACTICE</span>
                        </div>
                        <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                          <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                            Focus category
                          </span>
                          <h3 className="mt-1.5 text-lg font-extrabold">{postCategory.title}</h3>
                          <p className="mt-1 min-h-10 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{postCategory.description}</p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">{questionCount} questions</span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">{levelCount} levels</span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">{levelCount ? Math.ceil(questionCount / levelCount) : 0} per level</span>
                          </div>
                          <span className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs font-extrabold text-emerald-800 dark:border-white/10 dark:text-emerald-300">
                            View levels <ArrowRight className="cbt-category-arrow h-4 w-4" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
          )
        )}

        {/* 7. PHYSICAL & MEDICAL BMI LAB */}
        {activeRoute === "medical" && (
          <div className="space-y-5">
            <section className={`medical-hero overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r ${forceConfig.bannerClass} p-6 sm:p-8`}>
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-emerald-950/25 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-100">
                    <Activity className="h-3.5 w-3.5" /> Physical preparation
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Medical &amp; fitness readiness</h2>
                  <p className="mt-2 max-w-2xl text-xs leading-relaxed text-emerald-50/85">
                    Track your measurements and preparation for {selectedPost}. This is a personal planning tool, not a medical assessment or an official eligibility decision.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/15 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-white/85">
                    <CheckCircle2 className="h-3 w-3 text-emerald-300" /> Application status: in progress
                  </div>
                </div>
                <div className="medical-emblem hidden items-center justify-center sm:flex">
                  <img src={forceConfig.logo} alt={`${forceConfig.name} emblem`} className="force-emblem-image medical-emblem-image" />
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.05fr_0.95fr]">
              <section className="cmd-surface rounded-2xl p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Your measurements</span>
                    <h3 className="mt-1 text-lg font-extrabold">Candidate profile</h3>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-[10px] font-extrabold ${forceConfig.badgeClass}`}>{forceConfig.name}</span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5 text-xs font-bold">
                    Height
                    <span className="grid grid-cols-2 gap-2">
                      <span className="relative">
                        <input
                          aria-label="Height in feet"
                          type="number"
                          min="1"
                          max="8"
                          value={heightFeet}
                          onChange={(event) => setHeightFeet(event.target.value === "" ? "" : Number(event.target.value))}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 pr-10 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                        />
                        <span className="absolute right-3 top-3 text-slate-400">ft</span>
                      </span>
                      <span className="relative">
                        <input
                          aria-label="Height in inches"
                          type="number"
                          min="0"
                          max="11"
                          value={heightInches}
                          onChange={(event) => setHeightInches(event.target.value === "" ? "" : Number(event.target.value))}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 pr-10 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                        />
                        <span className="absolute right-3 top-3 text-slate-400">in</span>
                      </span>
                    </span>
                  </label>
                  <label className="space-y-1.5 text-xs font-bold">
                    Weight
                    <span className="relative block">
                      <input
                        type="number"
                        min="20"
                        max="300"
                        step="0.1"
                        value={weightKg}
                        onChange={(event) => setWeightKg(event.target.value === "" ? "" : Number(event.target.value))}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 pr-12 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                      />
                      <span className="absolute right-3 top-3 text-slate-400">kg</span>
                    </span>
                  </label>
                  <label className="space-y-1.5 text-xs font-bold">
                    Age
                    <span className="relative block">
                      <input
                        type="number"
                        min="15"
                        max="60"
                        value={candidateAge}
                        onChange={(event) => setCandidateAge(event.target.value === "" ? "" : Number(event.target.value))}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 pr-14 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                      />
                      <span className="absolute right-3 top-3 text-slate-400">years</span>
                    </span>
                  </label>
                  <label className="space-y-1.5 text-xs font-bold">
                    Gender
                    <select
                      value={gender}
                      onChange={(event) => setGender(event.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Prefer not to say</option>
                    </select>
                  </label>
                  <label className="space-y-1.5 text-xs font-bold sm:col-span-2">
                    Chest expansion (optional)
                    <span className="relative block">
                      <input
                        type="number"
                        min="0"
                        max="20"
                        step="0.1"
                        value={chestExpansion}
                        onChange={(event) => setChestExpansion(event.target.value === "" ? "" : Number(event.target.value))}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 pr-14 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                      />
                      <span className="absolute right-3 top-3 text-slate-400">inches</span>
                    </span>
                  </label>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMedicalSubmitted(false)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-extrabold text-slate-700 transition hover:border-emerald-400 dark:border-white/10 dark:bg-black/25 dark:text-slate-200"
                  >
                    Calculate BMI
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedBmi(bmi);
                      setMedicalSubmitted(true);
                    }}
                    className={`rounded-xl px-3 py-2.5 text-xs font-extrabold transition ${forceConfig.btnClass}`}
                  >
                    Submit details
                  </button>
                </div>
                {medicalSubmitted && (
                  <p className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    Profile details saved for this session.
                  </p>
                )}
                <p className="mt-3 text-[10px] text-slate-500 dark:text-slate-400">Height converted: {heightCm} cm. Measurements are kept in this page session.</p>
              </section>

              <div className="space-y-5">
                <section className="cmd-surface rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-300">Body mass index</span>
                      <h3 className="mt-1 text-lg font-extrabold">BMI estimate</h3>
                    </div>
                    <div className="rounded-xl bg-sky-500/10 p-3 text-sky-600 dark:text-sky-300"><Activity className="h-5 w-5" /></div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="text-4xl font-extrabold tracking-tight">{submittedBmi ?? "--"}</div>
                      <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">kg/m² • based on entered height and weight</div>
                    </div>
                    <span className={`rounded-full px-3 py-1.5 text-[11px] font-extrabold ${submittedBmi === null ? "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300" : bmiStatus === "Standard Fit" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-800 dark:text-amber-300"}`}>{submittedBmi === null ? "Awaiting submission" : bmiStatus}</span>
                  </div>
                  <div className="mt-5">
                    <div className="relative h-2.5 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400">
                      <span className="absolute -top-1.5 h-[22px] w-[3px] rounded-full bg-slate-900 ring-2 ring-white dark:bg-white dark:ring-slate-900" style={{ left: `${submittedBmi === null ? 2 : Math.min(98, Math.max(2, ((submittedBmi - 15) / 25) * 100))}%` }} />
                    </div>
                    <div className="mt-2 flex justify-between text-[9px] font-semibold text-slate-500 dark:text-slate-400"><span>Below 18.5</span><span>18.5–24.9 reference range</span><span>25+</span></div>
                  </div>
                  <p className="mt-4 rounded-xl bg-slate-50 p-3 text-[10px] leading-relaxed text-slate-600 dark:bg-black/25 dark:text-slate-300">
                    BMI is a general screening estimate and does not determine fitness or military eligibility. Consult a qualified health professional and check the official recruitment criteria.
                  </p>
                </section>

                <section className="cmd-surface rounded-2xl p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Preparation checklist</span>
                      <h3 className="mt-1 text-lg font-extrabold">My readiness tasks</h3>
                    </div>
                    <span className="text-sm font-extrabold">{medicalCheckCount}/{medicalChecks.length}</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                    <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${physicalReadiness}%` }} />
                  </div>
                  <div className="mt-4 space-y-2">
                    {medicalChecks.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        aria-pressed={Boolean(fitness[item.key])}
                        onClick={() => setFitness((previous) => ({ ...previous, [item.key]: !previous[item.key] }))}
                        className="flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-left transition hover:border-emerald-400 dark:border-white/10 dark:bg-black/20"
                      >
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${fitness[item.key] ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" : "bg-slate-200 text-slate-500 dark:bg-white/10 dark:text-slate-400"}`}>
                          <CheckCircle2 className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-extrabold">{item.label}</span>
                          <span className="mt-0.5 block text-[10px] text-slate-500 dark:text-slate-400">{item.detail}</span>
                        </span>
                        <span className={`text-[9px] font-extrabold uppercase ${fitness[item.key] ? "text-emerald-600 dark:text-emerald-300" : "text-slate-400"}`}>{fitness[item.key] ? "Ready" : "To do"}</span>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <section className="cmd-surface rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Post-specific reference</span>
                  <h3 className="mt-1 text-base font-extrabold">{medicalForceConfig.name} • {medicalPostTitle}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => setActiveRoute(loginRole === "admin" ? "admin" : "home")} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold dark:bg-white/10">
                    {loginRole === "admin" ? "Back to Admin Dashboard" : "Back to Home"}
                  </button>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs font-bold">
                  Select Force
                  <select
                    value={medicalForceId}
                    onChange={(event) => {
                      const nextForceId = event.target.value;
                      const nextForce = FORCES_DATA[nextForceId] || FORCES_DATA.army;
                      setMedicalForceId(nextForceId);
                      setMedicalPostTitle(nextForce.posts[0].title);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                  >
                    {Object.values(FORCES_DATA).map((force) => (
                      <option key={force.id} value={force.id}>{force.name}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5 text-xs font-bold">
                  Select Post
                  <select
                    value={medicalPostTitle}
                    onChange={(event) => setMedicalPostTitle(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                  >
                    {medicalPostOptions.map((post) => (
                      <option key={post.id} value={post.title}>{post.title}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-black/25"><div className="mb-1 font-extrabold text-slate-500 dark:text-slate-400">Age criteria</div>{medicalPostDetails.age}</div>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-black/25"><div className="mb-1 font-extrabold text-slate-500 dark:text-slate-400">Height criteria</div>{medicalPostDetails.height}</div>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-black/25"><div className="mb-1 font-extrabold text-slate-500 dark:text-slate-400">Official selection process</div>{medicalPostDetails.stages}</div>
              </div>
              <p className="mt-3 text-[10px] text-slate-500 dark:text-slate-400">Criteria may change between recruitment notices. Verify all requirements against the latest official advertisement.</p>
            </section>
          </div>
        )}

        {/* 8. SHORT GUIDANCE VIDEO */}
        {activeRoute === "video" && (
          <div className="cmd-surface rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold flex items-center gap-2">
                <Video className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                {GUIDANCE_SHORT_VIDEO.title}
              </h2>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold">
                {GUIDANCE_SHORT_VIDEO.duration}
              </span>
            </div>

            <video
              controls
              preload="metadata"
              playsInline
              poster="/images/army-scene.svg"
              src={GUIDANCE_SHORT_VIDEO.src}
              className="mx-auto block aspect-[9/16] max-h-[520px] w-full rounded-2xl bg-black object-contain"
            >
              Aapka browser video tag support nahi karta.
            </video>

            <ul className="space-y-2 text-xs sm:text-sm">
              {GUIDANCE_SHORT_VIDEO.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.main>

    </div>
  );
}
