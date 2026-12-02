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
  Play,
  Video,
  Menu,
  X,
} from "lucide-react";
import armyCardImage from "./assets/img-1.jpeg";
import armyLogoImage from "./assets/img-2.jpeg";
import navyCardImage from "./assets/img-3.jpeg";
import navyLogoImage from "./assets/img-4.jpeg";
import airForceCardImage from "./assets/img-5.jpeg";
import airForceLogoImage from "./assets/img-6.jpeg";
import homeBackgroundImage from "./assets/img-7.jpeg";
import "./index.css";

const PROGRESS_STORAGE_KEY = "pakforces_cadet_progress_v2";
const LEVELS = [1, 2, 3, 4, 5];
const MEDICAL_CHECKS = [
  { key: "eyesight", label: "Eyesight & colour vision", detail: "Review the official vision standard for your post." },
  { key: "run1600m", label: "1.6 km running practice", detail: "Track your time and build stamina gradually." },
  { key: "pushups", label: "Strength & endurance", detail: "Practise push-ups, sit-ups and chin-ups safely." },
  { key: "hearing", label: "Hearing & general health", detail: "Check any post-specific medical requirements." },
];
const SUBJECTS = [
  "Verbal Intelligence",
  "Non-Verbal Intelligence",
  "Physics",
  "Mathematics",
  "General Knowledge",
  "English",
];
const SUBJECT_DESCRIPTIONS = {
  "Verbal Intelligence": "Sequences, word logic and verbal reasoning",
  "Non-Verbal Intelligence": "Visual patterns, shapes and spatial reasoning",
  Physics: "Core concepts, units and applied calculations",
  Mathematics: "Algebra, arithmetic and quantitative reasoning",
  "General Knowledge": "World capitals and general awareness",
  English: "Vocabulary, synonyms and antonyms",
};
const QUESTIONS_PER_SUBJECT = 100;
const CBT_QUESTION_COUNT = 200;
const CBT_DURATION_SECONDS = 60 * 60;
const CBT_STORAGE_KEY = "pakforces_cbt_results_v1";

const FORCES_DATA = {
  army: {
    id: "army",
    name: "PAK ARMY",
    commandTitle: "PAK ARMY COMMAND CENTER",
    subtitle: "PMA Long Course, TCC, AFNS, AMC, Clerk & Sepahi",
    image: armyCardImage,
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
    image: navyCardImage,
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
    image: airForceCardImage,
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
    seats: post.seats,
    lastDate: post.lastDate,
  }))
);

const GUIDANCE_SHORT_VIDEO = {
  title: "Cadet Guidance: Initial Test, 5-Level MCQs, CBT & Medical",
  duration: "02:45 Guidance Short",
  src: "/videos/guidance.mp4",
  tips: [
    "Har level mein 600 original MCQs hain — har subject ke 100 sawal, apni pace par practice karein.",
    "Kam az kam 60% score par agla level unlock hota hai aur aapki progress browser mein save rehti hai.",
    "Initial test ke saath Physical/BMI standards aur CBT speed par rozana practice karein.",
  ],
};

const WORLD_CAPITALS = [
  ["Afghanistan", "Kabul"], ["Albania", "Tirana"], ["Argentina", "Buenos Aires"],
  ["Australia", "Canberra"], ["Bangladesh", "Dhaka"], ["Bhutan", "Thimphu"],
  ["Brazil", "Brasilia"], ["Canada", "Ottawa"], ["China", "Beijing"],
  ["Egypt", "Cairo"], ["France", "Paris"], ["Germany", "Berlin"],
  ["India", "New Delhi"], ["Indonesia", "Jakarta"], ["Iran", "Tehran"],
  ["Iraq", "Baghdad"], ["Italy", "Rome"], ["Japan", "Tokyo"],
  ["Jordan", "Amman"], ["Kenya", "Nairobi"],
];

const ENGLISH_WORD_PAIRS = [
  ["diligent", "hardworking", "lazy"], ["expand", "enlarge", "contract"],
  ["ancient", "old", "modern"], ["scarce", "rare", "abundant"],
  ["rapid", "swift", "slow"], ["brave", "courageous", "cowardly"],
  ["begin", "start", "end"], ["calm", "peaceful", "agitated"],
  ["permit", "allow", "forbid"], ["fragile", "delicate", "sturdy"],
  ["assist", "help", "hinder"], ["conceal", "hide", "reveal"],
  ["accept", "receive", "reject"], ["vacant", "empty", "occupied"],
  ["accurate", "precise", "incorrect"], ["eager", "keen", "reluctant"],
  ["generous", "charitable", "selfish"], ["modest", "humble", "boastful"],
  ["vanish", "disappear", "appear"], ["hostile", "antagonistic", "friendly"],
];

function makeQuestion(id, subject, number, question, answer, distractors, explanation) {
  const options = [String(answer), ...distractors.map(String)];
  const rotation = number % options.length;
  const rotatedOptions = [...options.slice(rotation), ...options.slice(0, rotation)];
  return {
    id,
    number,
    subject,
    question,
    options: rotatedOptions,
    correctAnswer: (options.length - rotation) % options.length,
    explanation,
  };
}

function createSubjectQuestion(subject, number, id) {
  if (subject === "Verbal Intelligence") {
    const start = 3 + ((number - 1) % 25);
    const step = 2 + Math.floor((number - 1) / 25);
    const answer = start + step * 4;
    return makeQuestion(
      id,
      subject,
      number,
      `Complete the sequence: ${start}, ${start + step}, ${start + step * 2}, ${start + step * 3}, ?`,
      answer,
      [answer + step, answer - step, answer + step * 2],
      `The sequence increases by ${step} each time.`
    );
  }

  if (subject === "Non-Verbal Intelligence") {
    const shapes = ["●", "◆", "▲", "■", "★", "⬟", "○", "◇", "▼", "□", "⬢", "△"];
    const start = number % shapes.length;
    const step = Math.floor(number / shapes.length) + 1;
    const sequence = Array.from({ length: 4 }, (_, i) => shapes[(start + step * i) % shapes.length]);
    const answer = shapes[(start + step * 4) % shapes.length];
    const distractors = shapes.filter((shape) => shape !== answer).slice(0, 3);
    return makeQuestion(
      id,
      subject,
      number,
      `Which shape continues this repeating visual pattern? ${sequence.join("  ")}  ?`,
      answer,
      distractors,
      `Move forward ${step} positions through the repeating shape sequence.`
    );
  }

  if (subject === "Physics") {
    const mass = 2 + (number % 20);
    const acceleration = 2 + (Math.floor(number / 20) % 10);
    const answer = mass * acceleration;
    return makeQuestion(
      id,
      subject,
      number,
      `A ${mass} kg object accelerates at ${acceleration} m/s². What net force acts on it?`,
      `${answer} N`,
      [`${answer + mass} N`, `${Math.max(1, answer - acceleration)} N`, `${answer * 2} N`],
      `Newton's second law gives F = ma = ${mass} × ${acceleration} = ${answer} N.`
    );
  }

  if (subject === "Mathematics") {
    const x = 2 + (number % 25);
    const coefficient = 2 + (Math.floor(number / 25) % 9);
    const constant = 3 + (number % 13);
    const total = coefficient * x + constant;
    return makeQuestion(
      id,
      subject,
      number,
      `Solve for x: ${coefficient}x + ${constant} = ${total}.`,
      x,
      [x + 1, Math.max(0, x - 1), x + 2],
      `Subtract ${constant}, then divide ${total - constant} by ${coefficient}; x = ${x}.`
    );
  }

  if (subject === "General Knowledge") {
    const [country, capital] = WORLD_CAPITALS[Math.floor((number - 1) / 5)];
    const format = (number - 1) % 5;
    const countryOptions = WORLD_CAPITALS.filter((pair) => pair[0] !== country)
      .slice((number * 3) % 15, (number * 3) % 15 + 3)
      .map((pair) => pair[0]);
    const capitalOptions = WORLD_CAPITALS.filter((pair) => pair[1] !== capital)
      .slice((number * 3) % 15, (number * 3) % 15 + 3)
      .map((pair) => pair[1]);
    const formats = [
      [`What is the capital of ${country}?`, capital, capitalOptions],
      [`${capital} is the capital of which country?`, country, countryOptions],
      [`Choose the correct capital city for ${country}.`, capital, capitalOptions],
      [`Which country has ${capital} as its capital?`, country, countryOptions],
      [`Complete the pair: ${country} — ?`, capital, capitalOptions],
    ];
    const [question, answer, distractors] = formats[format];
    return makeQuestion(id, subject, number, question, answer, distractors, `${capital} is the capital of ${country}.`);
  }

  const [word, synonym, opposite] = ENGLISH_WORD_PAIRS[Math.floor((number - 1) / 5)];
  const mode = (number - 1) % 5;
  const asksSynonym = mode % 2 === 0;
  const answer = asksSynonym ? synonym : opposite;
  const distractors = asksSynonym
    ? [opposite, "ordinary", "uncertain"]
    : [synonym, "ordinary", "uncertain"];
  const question = [
    `Choose the closest synonym of "${word}".`,
    `Choose the antonym of "${word}".`,
    `Which option has the same meaning as "${word}"?`,
    `Which word is opposite in meaning to "${word}"?`,
    `Select the best ${asksSynonym ? "synonym" : "antonym"} for "${word}".`,
  ][mode];
  return makeQuestion(id, subject, number, question, answer, distractors, `“${synonym}” means ${word}; “${opposite}” is its opposite.`);
}

function generateLevelQuestionBank(forceId, postTitle, level) {
  return SUBJECTS.flatMap((subject) =>
    Array.from({ length: QUESTIONS_PER_SUBJECT }, (_, index) => {
      const number = index + 1;
      const id = `${forceId}-${postTitle}-L${level}-${subject}-${number}`;
      return {
        ...createSubjectQuestion(subject, number, id),
        level,
      };
    })
  );
}

function generateCbtQuestionBank(forceId, postTitle) {
  const levelQuestions = generateLevelQuestionBank(forceId, postTitle, 1);
  const questionsBySubject = SUBJECTS.map((subject) =>
    levelQuestions.filter((question) => question.subject === subject)
  );

  return Array.from({ length: CBT_QUESTION_COUNT }, (_, index) => {
    const subjectIndex = index % SUBJECTS.length;
    const subjectQuestionIndex = Math.floor(index / SUBJECTS.length);
    return {
      ...questionsBySubject[subjectIndex][subjectQuestionIndex],
      id: `${forceId}-${postTitle}-CBT-${index + 1}`,
      number: index + 1,
    };
  });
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

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeRoute, setActiveRoute] = useState("home"); // home | login | levels | progress | cbt | medical | dashboard | vacancies | video
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginMode, setLoginMode] = useState("login");
  const [selectedForce, setSelectedForce] = useState("army");
  const [selectedPost, setSelectedPost] = useState("PMA Long Course");
  const [cadetName, setCadetName] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showFiveMinModal, setShowFiveMinModal] = useState(false);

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
  const [cbtIdx, setCbtIdx] = useState(0);
  const [cbtAnswers, setCbtAnswers] = useState({});
  const [cbtSecs, setCbtSecs] = useState(CBT_DURATION_SECONDS);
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

  // Login form state
  const [loginPost, setLoginPost] = useState("PMA Long Course");
  const [loginName, setLoginName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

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

  useEffect(() => {
    if (isLoggedIn) return;
    const timer = setTimeout(() => setShowFiveMinModal(true), 300000);
    return () => clearTimeout(timer);
  }, [isLoggedIn]);

  const forceConfig = FORCES_DATA[selectedForce] || FORCES_DATA.army;
  const postDetails =
    forceConfig.posts.find((p) => p.title === selectedPost) || forceConfig.posts[0];

  const progressKey = `${selectedForce}-${selectedPost}`;
  const currentProgress = progressMap[progressKey] || {
    unlockedLevel: 1,
    completedLevels: [],
    scores: {},
    attemptedCounts: {},
    correctCounts: {},
  };

  const openForceLogin = (forceId, mode = "login") => {
    const f = FORCES_DATA[forceId] || FORCES_DATA.army;
    setSelectedForce(forceId);
    setLoginPost(f.posts[0].title);
    setLoginMode(mode);
    setShowFiveMinModal(false);
    setActiveRoute("login");
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanName = loginName.trim();
    const key = `${selectedForce}-${loginPost}`;
    const resumeLevel = progressMap[key]?.unlockedLevel || 1;

    setSelectedPost(loginPost);
    setCadetName(cleanName);
    setIsLoggedIn(true);
    setActiveLevel(resumeLevel);
    setPageIdx(0);
    setSelectedAnswers({});
    setSubjectFilter("All");
    setLockNotice("");
    setActiveRoute("dashboard");
  };

  const questionBank = useMemo(
    () => generateLevelQuestionBank(selectedForce, selectedPost, activeLevel),
    [selectedForce, selectedPost, activeLevel]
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

  const cbtQuestions = useMemo(
    () => generateCbtQuestionBank(selectedForce, selectedPost),
    [selectedForce, selectedPost]
  );

  const cbtSubjectStats = useMemo(
    () =>
      SUBJECTS.map((subject) => {
        const subjectQuestions = cbtQuestions.filter((question) => question.subject === subject);
        const attempted = subjectQuestions.filter((question) =>
          Object.prototype.hasOwnProperty.call(cbtAnswers, cbtQuestions.indexOf(question))
        );
        const correct = attempted.filter(
          (question) => cbtAnswers[cbtQuestions.indexOf(question)] === question.correctAnswer
        ).length;
        return {
          subject,
          attempted: attempted.length,
          correct,
          percentage: attempted.length ? Math.round((correct / attempted.length) * 100) : null,
        };
      }),
    [cbtAnswers, cbtQuestions]
  );

  const completeCbtExam = useCallback(() => {
    if (cbtSubmitted) return;
    const attempted = Object.keys(cbtAnswers).length;
    const correct = cbtQuestions.reduce(
      (total, question, index) => total + (cbtAnswers[index] === question.correctAnswer ? 1 : 0),
      0
    );
    const percentage = Math.round((correct / cbtQuestions.length) * 100);
    const attemptedSubjects = cbtSubjectStats.filter((item) => item.attempted > 0);
    const strongest = [...attemptedSubjects].sort((a, b) => b.percentage - a.percentage)[0];
    const weakest = attemptedSubjects.length > 1
      ? [...attemptedSubjects].sort((a, b) => a.percentage - b.percentage)[0]
      : null;

    const result = {
      forceId: selectedForce,
      postTitle: selectedPost,
      attempted,
      correct,
      total: cbtQuestions.length,
      percentage,
      passed: percentage >= 60,
      strongest,
      weakest,
      subjectStats: cbtSubjectStats,
      completedAt: new Date().toISOString(),
    };
    setCbtResult(result);
    setCbtHistory((previous) => ({
      ...previous,
      [`${selectedForce}-${selectedPost}`]: result,
    }));
    setCbtSubmitted(true);
  }, [cbtAnswers, cbtQuestions, cbtSubjectStats, cbtSubmitted, selectedForce, selectedPost]);

  useEffect(() => {
    if (activeRoute !== "cbt" || cbtSubmitted) return undefined;
    const timer = setInterval(() => {
      if (cbtSecs <= 1) {
        clearInterval(timer);
        completeCbtExam();
        setCbtSecs(0);
        return;
      }
      setCbtSecs((seconds) => Math.max(0, seconds - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeRoute, cbtSecs, cbtSubmitted, completeCbtExam]);

  const heightCm = Number((heightFeet * 30.48 + heightInches * 2.54).toFixed(1));
  const bmi = Number((weightKg / Math.pow(heightCm / 100, 2)).toFixed(1));
  const bmiStatus = bmi < 18.5 ? "Underweight" : bmi >= 25 ? "Overweight" : "Standard Fit";
  const medicalCheckCount = MEDICAL_CHECKS.filter((item) => fitness[item.key]).length;
  const physicalReadiness = Math.round((medicalCheckCount / MEDICAL_CHECKS.length) * 100);
  const readinessScore = Math.min(100, currentProgress.completedLevels.length * 20);
  const mcqsAttempted = Object.values(currentProgress.attemptedCounts || {}).reduce(
    (total, count) => total + count,
    0
  );
  const mcqsCorrect = Object.values(currentProgress.correctCounts || {}).reduce(
    (total, count) => total + count,
    0
  );
  const averageAccuracy = mcqsAttempted ? Math.round((mcqsCorrect / mcqsAttempted) * 100) : 0;
  const savedCbtResult = cbtHistory[progressKey] || null;

  const cbtMinutes = String(Math.floor(cbtSecs / 60)).padStart(2, "0");
  const cbtSeconds = String(cbtSecs % 60).padStart(2, "0");
  const navigationItems = [
    { id: "home", label: "Home" },
    { id: "dashboard", label: "Dashboard" },
    { id: "vacancies", label: "Live Vacancies" },
    { id: "levels", label: "MCQ Prep" },
    { id: "cbt", label: "CBT Simulator" },
    { id: "medical", label: "Medical & BMI" },
    { id: "video", label: "Short Guide" },
  ];

  return (
    <div
      className="cmd-shell"
      style={activeRoute === "home" ? {
        backgroundImage: `linear-gradient(${darkMode ? "rgba(2, 6, 23, 0.5), rgba(2, 6, 23, 0.62)" : "rgba(248, 250, 252, 0.3), rgba(248, 250, 252, 0.36)"}), url("${homeBackgroundImage}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      } : undefined}
    >
      {/* LIVE VACANCY TICKER */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-800 to-teal-900 text-white py-2 px-4 text-xs flex items-center gap-3 overflow-hidden">
        <span className="font-extrabold uppercase tracking-wider shrink-0 bg-white/10 border border-white/15 px-2.5 py-1 rounded-full text-[10px]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-300 mr-1.5 align-middle" />
          LIVE VACANCIES
        </span>

        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <div className="animate-vacancy-ticker text-xs">
            {[...VACANCIES_LIST, ...VACANCIES_LIST].map((v, idx) => (
              <span key={`${v.id}-${idx}`} className="mx-6">
                <strong>{v.forceName}:</strong> {v.post} ({v.qual}) — Last Date:{" "}
                <span className="underline font-bold">{v.lastDate}</span>
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveRoute("vacancies")}
          className="px-3 py-1.5 rounded-lg bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold text-[11px] shrink-0 cursor-pointer"
        >
          View All Jobs
        </button>
      </div>

      {/* CLEAN NAVBAR */}
      <header className={`sticky top-0 z-40 border-b px-5 py-3 backdrop-blur-md ${
        activeRoute === "home"
          ? "border-white/15 bg-gradient-to-r from-emerald-950/95 via-emerald-900/90 to-teal-950/95 text-white shadow-lg shadow-black/10"
          : "border-slate-200 bg-white/90 text-slate-900 dark:border-white/10 dark:bg-[#070b0e]/90 dark:text-slate-100"
      }`}>
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveRoute("home");
              setMobileMenuOpen(false);
            }}
            className="flex shrink-0 items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-9 h-9 rounded-lg bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center">
              PF
            </span>
            <div>
              <div className="font-extrabold text-sm tracking-wide">PAKFORCES COMMAND</div>
              <div className={`text-[10px] ${activeRoute === "home" ? "text-emerald-100/70" : "text-slate-500 dark:text-slate-400"}`}>
                FORCE READINESS • {currentProgress.unlockedLevel}/5 LEVELS UNLOCKED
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
                  className={`rounded-lg px-2.5 py-1.5 transition cursor-pointer ${
                    activeRoute === item.id
                      ? "bg-emerald-600 text-white font-extrabold"
                      : activeRoute === "home"
                        ? "bg-white/10 text-white hover:bg-white/20"
                        : "bg-slate-100 dark:bg-white/5 hover:bg-emerald-500/15"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setDarkMode((previous) => !previous)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 cursor-pointer ${
                  activeRoute === "home"
                    ? "bg-white/10 text-white hover:bg-white/20"
                    : "bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10"
                }`}
              >
                {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className={`h-3.5 w-3.5 ${activeRoute === "home" ? "text-white" : "text-slate-700"}`} />}
                <span>{darkMode ? "Light" : "Dark"}</span>
              </button>
            </nav>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((previous) => !previous)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold 2xl:hidden ${
                activeRoute === "home" ? "bg-white/10 text-white hover:bg-white/20" : "bg-slate-100 dark:bg-white/5"
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">{mobileMenuOpen ? "Close" : "Menu"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openForceLogin(selectedForce, "login");
              }}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-600/30 bg-white/70 px-2.5 py-2 text-xs font-extrabold text-emerald-800 hover:bg-emerald-50 dark:bg-white/5 dark:text-emerald-300 dark:hover:bg-emerald-500/10 sm:px-3.5"
            >
              <LogIn className="w-3.5 h-3.5" /> Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openForceLogin(selectedForce, "signup");
              }}
              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-700 sm:px-3.5"
            >
              <UserPlus className="w-3.5 h-3.5" /> Sign Up
            </button>
          </div>

          {mobileMenuOpen && (
            <nav className={`order-3 flex w-full flex-wrap items-center justify-end gap-1.5 border-t pt-3 text-xs font-semibold 2xl:hidden ${
              activeRoute === "home" ? "border-white/15" : "border-slate-200 dark:border-white/10"
            }`} aria-label="Main navigation">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveRoute(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2 transition cursor-pointer ${
                    activeRoute === item.id
                      ? "bg-emerald-600 text-white font-extrabold"
                      : activeRoute === "home"
                        ? "bg-white/10 text-white hover:bg-white/20"
                        : "bg-slate-100 dark:bg-white/5 hover:bg-emerald-500/15"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setDarkMode((previous) => !previous)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 ${
                  activeRoute === "home" ? "bg-white/10 text-white" : "bg-slate-100 dark:bg-white/5"
                }`}
              >
                {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5" />}
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-7 space-y-7">
        {/* 1. HOME */}
        {activeRoute === "home" && (
          <div className="-mx-2 space-y-7 sm:-mx-3">
            <div className="text-center space-y-2.5 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NEXT-GEN ISSB &amp; INITIAL TEST PREPARATION</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Select Your Force &amp; Launch Your{" "}
                <span className="text-emerald-600 dark:text-emerald-400">Command Career</span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Kisi force ko select karein, apni post choose karein aur 5 levels mein har subject ke 100 original MCQs apni pace par practice karein.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {Object.values(FORCES_DATA).map((f) => {
                return (
                  <div
                    key={f.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${f.name} and open login`}
                    onClick={() => openForceLogin(f.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openForceLogin(f.id);
                      }
                    }}
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(3, 10, 12, 0.12), rgba(3, 10, 12, 0.76)), url("${f.image}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                    className={`force-card cmd-surface ${f.cardClass} rounded-2xl p-5 flex flex-col justify-between cursor-pointer`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-white/40 bg-white p-0.5 shadow-lg">
                          <img src={f.logo} alt={`${f.name} emblem`} className="h-full w-full object-contain" />
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-black/35 border border-white/20 text-white">
                          {f.posts.length} Live Posts
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-white">{f.name}</h3>
                      <p className="text-xs text-white/75 mt-1">{f.subtitle}</p>

                      <div className="mt-4 space-y-1.5 text-xs">
                        {f.posts.slice(0, 2).map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between py-1.5 border-b border-white/15 text-white/90"
                          >
                            <span className="font-medium">• {p.title}</span>
                            <span className="font-bold text-emerald-200">{p.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <span
                      className={`mt-5 block w-full py-2.5 px-3 rounded-lg text-center text-xs font-extrabold cursor-pointer transition ${f.btnClass}`}
                    >
                      Select {f.name} &amp; Login →
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div
                onClick={() => setActiveRoute("vacancies")}
                className="cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between"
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
                className="cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between"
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
                className="cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      5-Level MCQ Bank
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400/20 text-amber-800 dark:text-amber-300">
                      600/Lvl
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
                className="cmd-surface rounded-2xl p-4 cursor-pointer flex flex-col justify-between"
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

        {/* 2. SPLIT FORCE LOGIN PAGE */}
        {activeRoute === "login" && (
          <div className="cmd-surface mx-auto w-full max-w-5xl rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div
              className="order-1 min-h-[320px] p-7 flex flex-col justify-between text-white lg:order-1"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(7, 11, 14, 0.5), rgba(7, 11, 14, 0.92)), url("${forceConfig.image}")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span className="w-fit text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 border border-white/25">
                {forceConfig.name}
              </span>
              <div>
                <h2 className="text-2xl font-extrabold">{forceConfig.name} Candidate Portal</h2>
                <p className="text-xs text-slate-200 mt-1">{forceConfig.subtitle}</p>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="order-2 flex flex-col justify-center p-6 sm:p-8 space-y-4 lg:order-2">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-[0.18em] ${forceConfig.accentText}`}>
                    Candidate access
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold">
                    {loginMode === "signup" ? "Create your profile" : "Welcome back"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRoute("home")}
                  className={`text-xs font-bold flex items-center gap-1 cursor-pointer ${forceConfig.accentText}`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Forces
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Choose your force and recruitment post to see the matching eligibility criteria and preparation plan.
              </p>

              <div className="space-y-2">
                <span className="block text-xs font-extrabold">Choose a force</span>
                <div className="grid grid-cols-3 gap-2">
                  {Object.values(FORCES_DATA).map((force) => (
                    <button
                      key={force.id}
                      type="button"
                      onClick={() => {
                        setSelectedForce(force.id);
                        setLoginPost(force.posts[0].title);
                      }}
                      className={`rounded-xl border px-2 py-2.5 text-[10px] font-extrabold transition cursor-pointer ${
                        selectedForce === force.id
                          ? `${force.btnClass} border-transparent`
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      }`}
                    >
                      {force.name}
                    </button>
                  ))}
                </div>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-xs font-extrabold">Select a {forceConfig.name} post</legend>
                <div className="grid max-h-36 grid-cols-2 gap-2 overflow-y-auto pr-1">
                  {forceConfig.posts.map((post) => (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => setLoginPost(post.title)}
                      className={`rounded-xl border p-2.5 text-left text-[10px] font-bold transition cursor-pointer ${
                        loginPost === post.title
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                          : "border-slate-200 bg-slate-50 hover:border-emerald-400 dark:border-white/10 dark:bg-white/5"
                      }`}
                    >
                      {post.title}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block text-xs font-bold">
                  Candidate name
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                    className="mt-1.5 w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15 text-xs"
                />
                </label>
                <label className="block text-xs font-bold">
                  Email address
                <input
                  type="email"
                  required
                  placeholder="cadet@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                    className="mt-1.5 w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15 text-xs"
                />
                </label>
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl font-extrabold text-xs cursor-pointer transition ${forceConfig.btnClass}`}
              >
                {loginMode === "signup" ? "Create profile & continue" : "Login & continue"} →
              </button>
            </form>
          </div>
        )}

        {/* 3. COMMAND AREA: SELF-PACED 5-LEVEL QUESTION BANK */}
        {activeRoute === "levels" && (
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
              <span className="self-start px-3 py-2 rounded-xl bg-black/25 border border-white/20 text-xs font-extrabold">
                {Object.keys(selectedAnswers).length}/600 answered • 100 per subject
              </span>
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
                        ? "Unlocked • 600 MCQs"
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
                        {latestProgressReport.scorePct}% accuracy • {latestProgressReport.attempted}/{latestProgressReport.totalCount} questions answered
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
                  {["All", ...SUBJECTS].map((sub) => (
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
                      {sub} {sub === "All" ? `(${questionBank.length})` : `(${QUESTIONS_PER_SUBJECT})`}
                    </button>
                  ))}
                </div>
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {subjectFilter === "All" ? (
                    <span>Choose a subject • 100 questions in each subject</span>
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
                  {SUBJECTS.map((subject, index) => {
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
                            {attempted}/100 attempted
                          </span>
                        </div>
                        <h3 className="mt-3 text-sm font-extrabold">{subject}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {SUBJECT_DESCRIPTIONS[subject]}
                        </p>
                        <span className={`mt-3 inline-flex items-center gap-1 text-xs font-extrabold ${forceConfig.accentText}`}>
                          Start 100 questions <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${forceConfig.badgeClass}`}>
                      {subjectFilter} • {QUESTIONS_PER_SUBJECT} MCQs
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSubjectFilter("All");
                        setPageIdx(0);
                      }}
                      className="text-xs font-bold text-slate-500 hover:text-emerald-600 dark:text-slate-400"
                    >
                      All subjects
                    </button>
                  </div>
                  <div className="space-y-3">
                    {currentQuestions.map((q) => (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                            Question {q.number} / {QUESTIONS_PER_SUBJECT}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-bold">{q.question}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, idx) => {
                            const chosen = selectedAnswers[q.id] === idx;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() =>
                                  setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }))
                                }
                                className={`p-2.5 rounded-lg text-left text-xs border flex items-center justify-between cursor-pointer ${
                                  chosen
                                    ? "bg-emerald-500/15 border-emerald-500 font-bold"
                                    : "bg-white dark:bg-black/25 border-slate-200 dark:border-white/10"
                                }`}
                              >
                                <span>
                                  <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                                </span>
                                {chosen && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                              </button>
                            );
                          })}
                        </div>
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
                    </div>
                    <button
                      type="button"
                      onClick={finalizeLevelSession}
                      className={`px-5 py-2.5 rounded-xl font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                    >
                      Finish Level {activeLevel}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Score</div>
                <div className="text-3xl font-extrabold mt-1">
                  {latestProgressReport?.scorePct ?? 0}%
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">Attempted</div>
                <div className="text-3xl font-extrabold mt-1">
                  {latestProgressReport?.attempted ?? 0} / {latestProgressReport?.totalCount ?? 600}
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
                onClick={() => setActiveRoute("dashboard")}
                className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-white/10 font-bold text-xs cursor-pointer"
              >
                Open Dashboard
              </button>
            </div>
          </div>
        )}

        {/* 5. DASHBOARD */}
        {activeRoute === "dashboard" && (
          <div className="space-y-5">
            <div className={`dashboard-hero rounded-2xl p-6 sm:p-8 bg-gradient-to-r ${forceConfig.bannerClass} flex flex-wrap items-center justify-between gap-5`}>
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full border border-white/20 bg-black/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                  Candidate dashboard
                </span>
                <div className="text-xs font-extrabold uppercase tracking-wider opacity-90">
                  {forceConfig.commandTitle}
                </div>
                <h2 className="text-2xl font-extrabold mt-1">
                  Welcome, {cadetName || "Cadet"}!
                </h2>
                <p className="text-xs opacity-90 mt-1">
                  Active Target Post: <strong>{selectedPost}</strong> • Unlocked Level:{" "}
                  <strong>Level {currentProgress.unlockedLevel}</strong>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveRoute("levels")}
                  className={`rounded-xl px-4 py-2.5 text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                >
                  Start MCQ practice →
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRoute("cbt")}
                  className="rounded-xl border border-white/25 bg-black/20 px-4 py-2.5 text-xs font-extrabold text-white cursor-pointer hover:bg-black/30"
                >
                  <Play className="mr-1 inline h-3.5 w-3.5" /> Start CBT
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { label: "Overall readiness", value: `${readinessScore}%`, note: `${currentProgress.completedLevels.length} of 5 levels passed` },
                { label: "MCQs attempted", value: mcqsAttempted.toLocaleString(), note: "Across saved level sessions" },
                { label: "Practice accuracy", value: mcqsAttempted ? `${averageAccuracy}%` : "—", note: mcqsAttempted ? `${mcqsCorrect} correct answers` : "Complete a practice session" },
                { label: "Latest CBT", value: savedCbtResult ? `${savedCbtResult.percentage}%` : "—", note: savedCbtResult ? `${savedCbtResult.correct}/${savedCbtResult.total} correct` : "No CBT result yet" },
              ].map((metric) => (
                <div key={metric.label} className="cmd-surface metric-card rounded-2xl p-4 sm:p-5">
                  <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">{metric.label}</div>
                  <div className="mt-1 text-2xl font-extrabold">{metric.value}</div>
                  <div className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">{metric.note}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_0.8fr]">
              <div className="cmd-surface rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Saved learning progress
                    </span>
                    <h3 className="mt-1 text-lg font-extrabold">5-Level MCQ tracker</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveRoute("levels")}
                    className={`rounded-lg px-3.5 py-2 text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                  >
                    Continue Level {currentProgress.unlockedLevel} →
                  </button>
                </div>
                <div className="mt-5 space-y-4">
                  {LEVELS.map((level) => {
                    const unlocked = level <= currentProgress.unlockedLevel;
                    const passed = currentProgress.completedLevels.includes(level);
                    const score = currentProgress.scores[level];
                    return (
                      <div key={level}>
                        <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                          <span className="font-bold">Level {level} {passed ? "• Passed" : unlocked ? "• Unlocked" : "• Locked"}</span>
                          <span className="font-bold text-slate-500 dark:text-slate-400">
                            {score === undefined ? "Not attempted" : `Best score ${score}%`}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                          <div
                            className={`h-full rounded-full ${passed ? "bg-emerald-500" : unlocked ? "bg-emerald-500/45" : "bg-slate-300 dark:bg-white/10"}`}
                            style={{ width: `${score ?? (unlocked ? 8 : 0)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <button
                  type="button"
                  onClick={() => setActiveRoute("cbt")}
                  className="cmd-surface action-tile rounded-2xl p-5 text-left cursor-pointer"
                >
                  <span className="inline-flex rounded-lg bg-sky-500/10 p-2 text-sky-600 dark:text-sky-300"><Play className="h-4 w-4" /></span>
                  <h3 className="mt-3 text-sm font-extrabold">Timed CBT mock</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">200 mixed questions with a score report.</p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRoute("medical")}
                  className="cmd-surface action-tile rounded-2xl p-5 text-left cursor-pointer"
                >
                  <span className="inline-flex rounded-lg bg-emerald-500/10 p-2 text-emerald-600 dark:text-emerald-300"><Activity className="h-4 w-4" /></span>
                  <h3 className="mt-3 text-sm font-extrabold">Physical &amp; BMI readiness</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Review your measurements and readiness checklist.</p>
                </button>
              </div>
            </div>

            <div className="cmd-surface rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Post information</span>
                  <h3 className="mt-1 text-lg font-extrabold">Eligibility criteria • {selectedPost}</h3>
                </div>
                <span className={`rounded-full px-3 py-1 text-[10px] font-extrabold ${forceConfig.badgeClass}`}>{forceConfig.name}</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
                <div className="criteria-item rounded-xl bg-slate-50 p-4 dark:bg-black/25">
                  <div className="mb-1 font-extrabold uppercase text-slate-500 dark:text-slate-400">Education</div>
                  <p>{postDetails.qual}</p>
                </div>
                <div className="criteria-item rounded-xl bg-slate-50 p-4 dark:bg-black/25">
                  <div className="mb-1 font-extrabold uppercase text-slate-500 dark:text-slate-400">Age requirement</div>
                  <p>{postDetails.age}</p>
                </div>
                <div className="criteria-item rounded-xl bg-slate-50 p-4 dark:bg-black/25">
                  <div className="mb-1 font-extrabold uppercase text-slate-500 dark:text-slate-400">Height / physical standard</div>
                  <p>{postDetails.height}</p>
                </div>
                <div className="criteria-item rounded-xl bg-slate-50 p-4 dark:bg-black/25">
                  <div className="mb-1 font-extrabold uppercase text-slate-500 dark:text-slate-400">Selection stages</div>
                  <p>{postDetails.stages}</p>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-slate-500 dark:text-slate-400">
                Confirm all eligibility and recruitment dates with the official force advertisement before applying.
              </p>
            </div>
          </div>
        )}

        {/* 6. LIVE VACANCIES PAGE */}
        {activeRoute === "vacancies" && (
          <div className="space-y-5">
            <div className="cmd-surface vacancy-heading rounded-2xl p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                <Briefcase className="h-3.5 w-3.5" /> Recruitment updates
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Live Vacancies &amp; Eligibility</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                Browse every listed Army, Navy and Air Force post. Review qualification and age details before starting post-specific practice.
              </p>
              <div className="mt-4 text-xs font-bold text-slate-500 dark:text-slate-400">
                {VACANCIES_LIST.length} posts listed • Select a post to open its preparation login
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {VACANCIES_LIST.map((v) => {
                const vacancyForce = FORCES_DATA[v.force];
                return (
                  <div key={v.id} className="cmd-surface vacancy-card rounded-2xl p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3 text-xs font-extrabold">
                      <span className={`rounded-full px-2.5 py-1 ${vacancyForce.badgeClass}`}>{v.forceName}</span>
                      <span className="text-right text-slate-500 dark:text-slate-400">Apply by<br />{v.lastDate}</span>
                    </div>
                    <h3 className="text-base font-extrabold">{v.post}</h3>
                    <p className="min-h-10 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{v.qual}</p>
                    <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 dark:bg-white/10">Age: {v.age}</span>
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 dark:bg-white/10">Seats: {v.seats}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedForce(v.force);
                        setLoginPost(v.post);
                        setSelectedPost(v.post);
                        setActiveRoute("login");
                      }}
                      className={`mt-1 w-full rounded-lg px-4 py-2.5 text-xs font-extrabold cursor-pointer ${vacancyForce.btnClass}`}
                    >
                      Apply &amp; Start Prep →
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 7. CBT SIMULATOR */}
        {activeRoute === "cbt" && (
          <div className="space-y-5">
            <section className={`exam-hero rounded-2xl bg-gradient-to-r ${forceConfig.bannerClass} p-5 sm:p-7`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full border border-white/20 bg-black/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">Computer-based practice exam</span>
                  <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Timed CBT mock test</h2>
                  <p className="mt-1 text-xs opacity-90">{forceConfig.name} • {selectedPost} • 200 mixed questions</p>
                </div>
                {!cbtSubmitted && (
                  <div className={`rounded-2xl border px-4 py-3 text-center ${cbtSecs <= 300 ? "border-red-300/40 bg-red-950/25" : "border-white/20 bg-black/15"}`} aria-live="polite">
                    <div className="text-[9px] font-extrabold uppercase tracking-wider opacity-80">Time remaining</div>
                    <div className={`mt-0.5 font-mono text-2xl font-extrabold ${cbtSecs <= 300 ? "text-red-100" : "text-white"}`}>{cbtMinutes}:{cbtSeconds}</div>
                  </div>
                )}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-white/15 bg-black/10 p-2.5"><div className="text-base font-extrabold">200</div><div className="text-[9px] opacity-80">Questions</div></div>
                <div className="rounded-xl border border-white/15 bg-black/10 p-2.5"><div className="text-base font-extrabold">60 min</div><div className="text-[9px] opacity-80">Time limit</div></div>
                <div className="rounded-xl border border-white/15 bg-black/10 p-2.5"><div className="text-base font-extrabold">60%</div><div className="text-[9px] opacity-80">Practice target</div></div>
              </div>
            </section>

            <section className="cmd-surface rounded-2xl p-4 sm:p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="text-xs font-bold">
                  Force
                  <select
                    value={selectedForce}
                    onChange={(event) => {
                      const nextForce = event.target.value;
                      setSelectedForce(nextForce);
                      setSelectedPost(FORCES_DATA[nextForce].posts[0].title);
                      setCbtIdx(0);
                      setCbtAnswers({});
                      setCbtSecs(CBT_DURATION_SECONDS);
                      setCbtResult(null);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-100 p-3 text-xs dark:border-white/15 dark:bg-black/35"
                  >
                    {Object.values(FORCES_DATA).map((force) => (
                      <option key={force.id} value={force.id}>{force.name}</option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-bold">
                  Recruitment post
                  <select
                    value={selectedPost}
                    onChange={(event) => {
                      setSelectedPost(event.target.value);
                      setCbtIdx(0);
                      setCbtAnswers({});
                      setCbtSecs(CBT_DURATION_SECONDS);
                      setCbtResult(null);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-100 p-3 text-xs dark:border-white/15 dark:bg-black/35"
                  >
                    {forceConfig.posts.map((post) => (
                      <option key={post.id} value={post.title}>{post.title}</option>
                    ))}
                  </select>
                </label>
              </div>

              {!cbtSubmitted ? (
                <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Question {cbtIdx + 1} of {cbtQuestions.length}</div>
                        <h3 className="mt-1 text-base font-extrabold leading-relaxed">{cbtQuestions[cbtIdx]?.question}</h3>
                      </div>
                      <span className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-extrabold ${forceConfig.badgeClass}`}>{cbtQuestions[cbtIdx]?.subject}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                      <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${((cbtIdx + 1) / cbtQuestions.length) * 100}%` }} />
                    </div>
                    <div className="space-y-2">
                      {cbtQuestions[cbtIdx]?.options.map((option, optionIndex) => {
                        const selected = cbtAnswers[cbtIdx] === optionIndex;
                        return (
                          <button
                            key={optionIndex}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setCbtAnswers((answers) => ({ ...answers, [cbtIdx]: optionIndex }))}
                            className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-xs transition cursor-pointer ${
                              selected
                                ? "border-emerald-500 bg-emerald-500/10 font-bold"
                                : "border-slate-200 bg-slate-50 hover:border-emerald-400 dark:border-white/10 dark:bg-black/20"
                            }`}
                          >
                            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${selected ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-300"}`}>{String.fromCharCode(65 + optionIndex)}</span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-t border-slate-200 pt-4 dark:border-white/10">
                      <button
                        type="button"
                        disabled={cbtIdx === 0}
                        onClick={() => setCbtIdx((index) => Math.max(0, index - 1))}
                        className="rounded-lg bg-slate-100 px-4 py-2.5 text-xs font-bold disabled:opacity-40 dark:bg-white/10"
                      >
                        ← Previous
                      </button>
                      {cbtIdx < cbtQuestions.length - 1 && (
                        <button
                          type="button"
                          onClick={() => setCbtIdx((index) => index + 1)}
                          className={`rounded-lg px-4 py-2.5 text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                        >
                          Next question →
                        </button>
                      )}
                      <button type="button" onClick={completeCbtExam} className="rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white cursor-pointer hover:bg-slate-700 dark:bg-white dark:text-slate-900">
                        Submit exam
                      </button>
                    </div>
                  </div>

                  <aside className="rounded-2xl bg-slate-50 p-4 dark:bg-black/20">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold">Question map</h3>
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{Object.keys(cbtAnswers).length}/{cbtQuestions.length} answered</span>
                    </div>
                    <div className="mt-2 flex gap-3 text-[9px] font-semibold text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-emerald-500" /> Answered</span>
                      <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-slate-300 dark:bg-white/20" /> Unanswered</span>
                    </div>
                    <div className="mt-3 grid max-h-72 grid-cols-5 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-8 xl:grid-cols-5">
                      {cbtQuestions.map((question, index) => {
                        const answered = cbtAnswers[index] !== undefined;
                        const current = index === cbtIdx;
                        return (
                          <button
                            key={question.id}
                            type="button"
                            aria-label={`Go to question ${index + 1}${answered ? ", answered" : ", unanswered"}`}
                            aria-current={current ? "step" : undefined}
                            onClick={() => setCbtIdx(index)}
                            className={`h-8 rounded-lg border text-[10px] font-bold transition ${
                              current
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : answered
                                  ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200"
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
                <div className="mt-5 space-y-5 rounded-2xl bg-slate-100 p-5 dark:bg-black/30">
                  <div className="flex flex-wrap items-center gap-5">
                    <div className="relative h-28 w-28 shrink-0">
                      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" role="img" aria-label={`CBT score ${cbtResult.percentage} percent`}>
                        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="9" className="text-slate-300 dark:text-white/10" />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="9"
                          strokeLinecap="round"
                          pathLength="100"
                          strokeDasharray={`${cbtResult.percentage} 100`}
                          className={cbtResult.passed ? "text-emerald-500" : "text-amber-500"}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-xl font-extrabold">{cbtResult.percentage}%</span>
                    </div>
                    <div className="space-y-2">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${cbtResult.passed ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-800 dark:text-amber-300"}`}>
                        {cbtResult.passed ? "TARGET REACHED" : "KEEP PRACTISING"}
                      </span>
                      <h3 className="text-xl font-extrabold">CBT performance report</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {cbtResult.correct} correct of {cbtResult.total} questions • {cbtResult.attempted} attempted • {cbtResult.total - cbtResult.attempted} unanswered
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Strongest: <strong>{cbtResult.strongest?.subject || "No answers yet"}</strong>
                        {" • "}
                        Needs practice: <strong>{cbtResult.weakest?.subject || (cbtResult.strongest ? "Complete more subjects to compare" : "No answers yet")}</strong>
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {cbtResult.subjectStats.map((item) => (
                      <div key={item.subject} className="rounded-xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5">
                        <div className="text-xs font-bold">{item.subject}</div>
                        <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{item.correct}/{item.attempted} correct • {item.percentage === null ? "Not attempted" : `${item.percentage}%`}</div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCbtSubmitted(false);
                      setCbtAnswers({});
                      setCbtIdx(0);
                      setCbtSecs(CBT_DURATION_SECONDS);
                      setCbtResult(null);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
                  >
                    Restart CBT
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {/* 8. PHYSICAL & MEDICAL BMI LAB */}
        {activeRoute === "medical" && (
          <div className="space-y-5">
            <section className={`medical-hero rounded-2xl bg-gradient-to-r ${forceConfig.bannerClass} p-6 sm:p-8`}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                <Activity className="h-3.5 w-3.5" /> Physical preparation
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Medical &amp; fitness readiness</h2>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed opacity-90">
                Track your measurements and preparation for {selectedPost}. This is a personal planning tool, not a medical assessment or an official eligibility decision.
              </p>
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
                          onChange={(event) => setHeightFeet(Math.max(1, Number(event.target.value) || 1))}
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
                          onChange={(event) => setHeightInches(Math.min(11, Math.max(0, Number(event.target.value) || 0)))}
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
                        onChange={(event) => setWeightKg(Math.max(20, Number(event.target.value) || 20))}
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
                        onChange={(event) => setCandidateAge(Math.min(60, Math.max(15, Number(event.target.value) || 15)))}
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
                        onChange={(event) => setChestExpansion(Math.max(0, Number(event.target.value) || 0))}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 pr-14 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/25"
                      />
                      <span className="absolute right-3 top-3 text-slate-400">inches</span>
                    </span>
                  </label>
                </div>
                <p className="mt-4 text-[10px] text-slate-500 dark:text-slate-400">Height converted: {heightCm} cm. Measurements are kept in this page session.</p>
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
                      <div className="text-4xl font-extrabold tracking-tight">{bmi}</div>
                      <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">kg/m² • based on entered height and weight</div>
                    </div>
                    <span className={`rounded-full px-3 py-1.5 text-[11px] font-extrabold ${bmiStatus === "Standard Fit" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-800 dark:text-amber-300"}`}>{bmiStatus}</span>
                  </div>
                  <div className="mt-5">
                    <div className="relative h-2.5 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400">
                      <span className="absolute -top-1.5 h-[22px] w-[3px] rounded-full bg-slate-900 ring-2 ring-white dark:bg-white dark:ring-slate-900" style={{ left: `${Math.min(98, Math.max(2, ((bmi - 15) / 25) * 100))}%` }} />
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
                    <span className="text-sm font-extrabold">{medicalCheckCount}/{MEDICAL_CHECKS.length}</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                    <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${physicalReadiness}%` }} />
                  </div>
                  <div className="mt-4 space-y-2">
                    {MEDICAL_CHECKS.map((item) => (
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
                  <h3 className="mt-1 text-base font-extrabold">{forceConfig.name} • {selectedPost}</h3>
                </div>
                <button type="button" onClick={() => setActiveRoute("dashboard")} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold dark:bg-white/10">Back to dashboard</button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-black/25"><div className="mb-1 font-extrabold text-slate-500 dark:text-slate-400">Age criteria</div>{postDetails.age}</div>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-black/25"><div className="mb-1 font-extrabold text-slate-500 dark:text-slate-400">Height criteria</div>{postDetails.height}</div>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-black/25"><div className="mb-1 font-extrabold text-slate-500 dark:text-slate-400">Official selection process</div>{postDetails.stages}</div>
              </div>
              <p className="mt-3 text-[10px] text-slate-500 dark:text-slate-400">Criteria may change between recruitment notices. Verify all requirements against the latest official advertisement.</p>
            </section>
          </div>
        )}

        {/* 9. SHORT GUIDANCE VIDEO */}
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
              src={GUIDANCE_SHORT_VIDEO.src}
              className="w-full max-h-[360px] rounded-xl bg-black"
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
      </main>

      {/* 5-MINUTE GUIDED LOGIN MODAL */}
      {showFiveMinModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="cmd-surface rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-extrabold">5 Minutes Complete — Save Your Progress</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Apni force aur post select karke login karein taake aapki 5-level MCQ progress save rahe aur agla level unlock ho sake.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowFiveMinModal(false)}
                className="px-3.5 py-2 rounded-lg bg-slate-200 dark:bg-white/10 text-xs font-bold cursor-pointer"
              >
                Later
              </button>
              <button
                type="button"
                onClick={() => openForceLogin(selectedForce)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Go to Force Login →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}