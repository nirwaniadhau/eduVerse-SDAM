// src/pages/LearningPathway.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, BookOpen, Play, CheckCircle } from "lucide-react";

/**
 * LearningPathway.jsx (single-file)
 * - Desktop-focused
 * - Tailwind CSS assumed
 * - Requires: framer-motion, lucide-react
 *
 * Features:
 * - Gamified curved path with larger nodes
 * - Avatar moves between nodes after completion
 * - 90% resource panel with YouTube embed and logic visualizer (bubble sort)
 * - Progress tracker
 * - Dense confetti celebration + hexagonal EduVerse badge & completion preface
 * - localStorage persistence (removed per requirements)
 */

/* ---------- Config & defaults ---------- */
const YT_ID = "tv-_1er1mWI"; // YouTube id (user provided)

const DEFAULT_LEVELS = [
  { id: 1, title: "Intro to SDAM", x: 8, y: 75, unlocked: true, completed: true },
  { id: 2, title: "Requirements", x: 28, y: 60, unlocked: true, completed: false },
  { id: 3, title: "UML Diagrams", x: 48, y: 72, unlocked: false, completed: false },
  { id: 4, title: "Design Patterns", x: 68, y: 52, unlocked: false, completed: false },
  { id: 5, title: "Architecture", x: 86, y: 30, unlocked: false, completed: false },
];

/* ---------- Avatar SVG ---------- */
const Avatar = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="avG" x1="0" x2="1">
        <stop offset="0" stopColor="#7c3aed" />
        <stop offset="1" stopColor="#06b6d4" />
      </linearGradient>
    </defs>
    <g>
      <circle cx="64" cy="36" r="22" fill="#ffd9b6" />
      <path d="M48 28c4-14 40-18 48 0" fill="#2d2d2d" />
      <rect x="34" y="58" rx="16" ry="16" width="60" height="44" fill="url(#avG)" />
    </g>
  </svg>
);

/* ---------- Confetti Component (dense) ---------- */
function ConfettiDense({ trigger }) {
  const ref = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !trigger) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles = [];
    const colors = ["#7C3AED", "#06B6D4", "#F59E0B", "#EC4899", "#10B981", "#60A5FA", "#A78BFA"];

    function rand(min, max) {
      return Math.random() * (max - min) + min;
    }

    // spawn dense confetti
    for (let i = 0; i < 600; i++) {
      particles.push({
        x: rand(0, w),
        y: rand(-h, 0),
        vx: rand(-2.5, 2.5),
        vy: rand(1, 6),
        size: rand(4, 10),
        color: colors[Math.floor(rand(0, colors.length))],
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.12, 0.12),
        life: rand(80, 220),
      });
    }

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);

    function step() {
      ctx.clearRect(0, 0, w, h);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.vy += 0.02; // gravity
        p.life--;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
        if (p.y > h + 30 || p.life <= 0) {
          // respawn above
          p.x = rand(0, w);
          p.y = rand(-h, -10);
          p.vx = rand(-2.5, 2.5);
          p.vy = rand(1, 6);
          p.life = rand(80, 220);
        }
      }
      animRef.current = requestAnimationFrame(step);
    }
    step();

    return () => {
      window.removeEventListener("resize", resize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [trigger]);

  return <canvas ref={ref} className="fixed inset-0 w-full h-full pointer-events-none z-[10000]" />;
}

/* ---------- Sorting Visualizer (canvas bubble sort) ---------- */
function SortingVisualizer({ width = 760, height = 240 }) {
  const canvasRef = useRef(null);
  const [arr, setArr] = useState([]);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    generate(40);
  }, []);

  function generate(size = 40) {
    const a = Array.from({ length: size }, () => Math.random());
    setArr(a);
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
    function render(highlights = []) {
      ctx.clearRect(0, 0, width, height);
      const barW = width / arr.length;
      arr.forEach((v, i) => {
        const x = i * barW;
        const barH = v * (height - 10);
        ctx.fillStyle = highlights.includes(i) ? "#f59e0b" : "#7c3aed";
        ctx.fillRect(x + 2, height - barH - 2, Math.max(1, barW - 4), barH);
      });
    }
    render();
  }, [arr, width, height]);

  async function animateBubble() {
    if (running) return;
    setRunning(true);
    const a = arr.slice();
    const n = a.length;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const barW = width / a.length;

    function draw(highlights = []) {
      ctx.clearRect(0, 0, width, height);
      a.forEach((v, i) => {
        const x = i * barW;
        const barH = v * (height - 10);
        ctx.fillStyle = highlights.includes(i) ? "#f59e0b" : "#7c3aed";
        ctx.fillRect(x + 2, height - barH - 2, Math.max(1, barW - 4), barH);
      });
    }

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        draw([j, j + 1]);
        await new Promise((r) => setTimeout(r, 30));
        if (a[j] > a[j + 1]) {
          const tmp = a[j];
          a[j] = a[j + 1];
          a[j + 1] = tmp;
          draw([j, j + 1]);
          await new Promise((r) => setTimeout(r, 30));
        }
      }
    }
    setArr(a);
    setRunning(false);
  }

  return (
    <div className="bg-white rounded-xl p-3 shadow-sm">
      <div className="flex items-center justify-between mb-2 gap-3">
        <div className="text-sm font-semibold">Interactive Logic Visualizer — Bubble Sort</div>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="12"
            max="200"
            defaultValue={40}
            onChange={(e) => generate(Number(e.target.value))}
            className="w-28"
          />
          <button disabled={running} onClick={() => generate(40)} className="px-3 py-1 rounded-md border text-sm">
            Shuffle
          </button>
          <button
            onClick={() => animateBubble()}
            className={`px-3 py-1 rounded-md text-sm text-white ${running ? "bg-gray-300" : "bg-gradient-to-r from-purple-600 to-blue-600"}`}
          >
            {running ? "Running..." : "Visualize"}
          </button>
        </div>
      </div>
      <canvas ref={canvasRef} width={width} height={height} className="w-full rounded-md border" />
      <div className="text-xs text-gray-500 mt-2">This mini simulator demonstrates algorithm behavior visually — useful for modelling logic flows.</div>
    </div>
  );
}

/* ---------- Header with progress ---------- */
function HeroHeader({ progress, total }) {
  const pct = Math.round((progress / total) * 100);
  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
      <div className="flex items-center gap-4">
        <div className="bg-gradient-to-br from-purple-600 to-blue-500 text-white rounded-2xl px-4 py-2 shadow-lg flex items-center gap-3">
          <Sparkles className="w-6 h-6" />
          <div>
            <div className="text-xs text-white/90">EduVerse</div>
            <div className="text-lg font-bold">Master Software Design Journey</div>
          </div>
        </div>
        <div className="hidden md:block text-sm text-gray-700">Playful, practical and academic — learn by doing.</div>
      </div>

      <div className="w-full md:w-80">
        <div className="text-xs text-gray-500">Progress</div>
        <div className="mt-2 bg-white rounded-full h-3 overflow-hidden border">
          <div className="h-3 bg-gradient-to-r from-purple-600 to-blue-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="text-right text-xs text-gray-600 mt-1 font-semibold">{progress}/{total} completed • {pct}%</div>
      </div>
    </div>
  );
}

/* ---------- Main Component ---------- */
export default function LearningPathway() {
  const [levels, setLevels] = useState(DEFAULT_LEVELS);
  const [active, setActive] = useState(null);
  const [avatarPos, setAvatarPos] = useState({ x: levels.find(l => l.completed)?.x ?? levels[0].x, y: levels.find(l => l.completed)?.y ?? levels[0].y });
  const [moving, setMoving] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const total = levels.length;
  const completedCount = levels.filter(l => l.completed).length;

  useEffect(() => {
    // reposition avatar on mount or levels change
    const lastCompleted = [...levels].reverse().find(l => l.completed);
    const pos = lastCompleted || levels.find(l => l.unlocked) || levels[0];
    setAvatarPos({ x: pos.x, y: pos.y });
    // if all completed -> trigger celebration
    if (levels.every(l => l.completed)) {
      // delay briefly for UX
      setTimeout(() => setCelebrate(true), 350);
    }
  }, [levels]);

  function openLevel(level) {
    if (!level.unlocked) return;
    setActive(level);
  }

  function markComplete(levelId) {
    setLevels(prev => {
      const idx = prev.findIndex(p => p.id === levelId);
      if (idx === -1) return prev;
      const clone = prev.map(x => ({ ...x }));
      clone[idx].completed = true;
      if (clone[idx + 1]) clone[idx + 1].unlocked = true;
      // move avatar to next position
      const next = clone[idx + 1] || clone[idx];
      setMoving(true);
      setAvatarPos({ x: next.x, y: next.y });
      setTimeout(() => setMoving(false), 700);
      return clone;
    });
    setActive(null);
  }

  function resetAll() {
    setLevels(DEFAULT_LEVELS.map((l, i) => ({ ...l, unlocked: i === 0 || i === 1, completed: i === 0 })));
    setCelebrate(false);
    // reset avatar
    const first = DEFAULT_LEVELS.find(l => l.completed) || DEFAULT_LEVELS[0];
    setAvatarPos({ x: first.x, y: first.y });
  }

  /* ---------- Path SVG (smooth curve) ---------- */
  function PathSVG() {
    const points = levels.map(l => ({ x: l.x, y: l.y }));
    let d = "";
    if (points.length > 0) {
      d = `M ${points[0].x} ${points[0].y}`;
      for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i];
        const p1 = points[i + 1];
        const cx1 = p0.x + (p1.x - p0.x) * 0.35;
        const cy1 = p0.y - 8;
        const cx2 = p0.x + (p1.x - p0.x) * 0.65;
        const cy2 = p1.y + 8;
        d += ` C ${cx1} ${cy1} ${cx2} ${cy2} ${p1.x} ${p1.y}`;
      }
    }
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="gPathMain" x1="0" x2="1">
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0.7" />
            <stop offset="1" stopColor="#06b6d4" stopOpacity="0.95" />
          </linearGradient>
          <filter id="glowBig" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path d={d} stroke="url(#gPathMain)" strokeWidth="0.9" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "url(#glowBig)", opacity: 0.95 }} />
      </svg>
    );
  }

  /* ---------- Node bubble ---------- */
  function NodeBubble({ level }) {
    const size = 120;
    const left = `${level.x}%`;
    const top = `${level.y}%`;
    const unlocked = level.unlocked;
    const completed = level.completed;

    const bgClass = completed
      ? "bg-gradient-to-br from-amber-400 to-amber-500 text-white ring-4 ring-amber-200"
      : unlocked
        ? "bg-gradient-to-br from-purple-600 to-blue-600 text-white ring-4 ring-purple-200"
        : "bg-gray-300 text-gray-600";

    return (
      <div key={level.id} style={{ left, top }} className="absolute -translate-x-1/2 -translate-y-1/2 z-10">
        <motion.div whileHover={{ scale: unlocked ? 1.06 : 1 }} onClick={() => openLevel(level)} className={`rounded-full flex flex-col items-center justify-center cursor-pointer shadow-2xl ${bgClass}`} style={{ width: size, height: size }}>
          <div className="text-xl font-bold">{level.id}</div>
          <div className="text-[12px] mt-1 text-center px-3">{level.title}</div>
        </motion.div>
        <div className="mt-2 text-xs text-white/90 text-center w-36">{completed ? "Completed" : unlocked ? "Open" : "Locked"}</div>
      </div>
    );
  }

  /* ---------- Resource Panel ---------- */
  function ResourcePanel({ level, onClose }) {
    const info = {
      1: {
        heading: "Introduction to Software Design & Modelling",
        bullets: [
          "What is modelling: abstraction & communication.",
          "Why SDAM matters: specification, design and team alignment.",
          "Outcomes: use-cases, class diagrams, sequence diagrams.",
        ],
      },
      2: {
        heading: "Requirements & Use Cases",
        bullets: [
          "Capture functional and non-functional requirements.",
          "Use-case diagrams show actors and system boundaries.",
          "Write clear scenarios to derive tests and models.",
        ],
      },
      3: {
        heading: "UML: Class & Sequence Diagrams",
        bullets: [
          "Class diagrams model structure: classes, attributes & relations.",
          "Sequence diagrams model object interactions over time.",
          "Translate use-case to sequence to reveal responsibilities.",
        ],
      },
      4: {
        heading: "Design Patterns (Intro)",
        bullets: [
          "Patterns are reusable solutions: Factory, Observer, Strategy.",
          "Apply patterns for maintainability; avoid overuse.",
          "Understand intent, structure and consequences.",
        ],
      },
      5: {
        heading: "Architectural Styles",
        bullets: [
          "Monolith vs microservices trade-offs.",
          "Layered, event-driven, hexagonal approaches.",
          "Choose architecture based on constraints and scale.",
        ],
      },
    }[level.id] || { heading: level.title, bullets: [] };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.98, opacity: 0 }} className="relative w-[92vw] h-[92vh] bg-gradient-to-b from-white/95 to-white/90 rounded-3xl shadow-2xl overflow-hidden flex">
          <div className="w-3/4 h-full overflow-y-auto p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white shadow-md"><BookOpen /></div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{info.heading}</h2>
                <p className="text-sm text-gray-600 mt-2">A focused, practical module for Software Design & Modelling (SDAM). Read, watch and practice using the simulator below.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <h3 className="font-semibold text-lg mb-2">Quick Read</h3>
                <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
                  {info.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <h3 className="font-semibold text-lg mb-2">Video Walkthrough</h3>
                <div className="w-full aspect-video rounded-md overflow-hidden bg-gray-100">
                  <iframe title={`yt-${level.id}`} className="w-full h-full" src={`https://www.youtube.com/embed/${YT_ID}`} allowFullScreen />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="font-semibold text-lg mb-3">Interactive Simulator — Visualize Logic</h3>
              <SortingVisualizer width={760} height={240} />
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="font-semibold">Reflection Prompts</h3>
              <ol className="list-decimal pl-5 text-sm text-gray-700 mt-2 space-y-2">
                <li>Which class in this module would contain the primary logic?</li>
                <li>Map one use-case to a sequence of calls you expect in your system.</li>
                <li>Note an edge-case and how the model should handle it.</li>
              </ol>
            </div>

            <div style={{ height: 40 }} />
          </div>

          <aside className="w-1/4 p-6 bg-gradient-to-b from-white to-gray-50 border-l border-gray-100">
            <div className="sticky top-6 space-y-5">
              <div className="bg-white p-4 rounded-xl shadow-sm text-center">
                <div className="text-xs text-gray-500">Module</div>
                <div className="text-lg font-bold text-gray-900">{level.title}</div>
                <div className="text-xs text-gray-500 mt-1">{completedCount}/{total} completed</div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-xs text-gray-500">Estimated time</div>
                <div className="text-lg font-semibold">10–25 min</div>
                <div className="text-xs text-gray-400 mt-2">Complete readings, watch and try the simulator.</div>
              </div>

              <div className="flex flex-col gap-2">
                <button onClick={() => markComplete(level.id)} className={`py-3 rounded-lg font-semibold ${level.completed ? 'bg-green-400 text-white cursor-default' : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'}`}>
                  {level.completed ? 'Completed ✓' : 'Mark as complete'}
                </button>
                <button onClick={onClose} className="py-2 rounded-lg border">Back to path</button>
              </div>

              <div className="bg-white p-3 rounded-lg text-xs text-gray-600 shadow-sm">
                <div className="font-semibold text-sm mb-2">Tip</div>
                <div>Complete interactive tasks for better retention. Sketch your class model alongside the simulator.</div>
              </div>
            </div>
          </aside>
        </motion.div>
      </div>
    );
  }

  /* ---------- Celebration overlay ---------- */
  function CelebrationOverlay() {
    return (
      <AnimatePresence>
        {celebrate && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-auto">
            {/* confetti canvas */}
            <ConfettiDense trigger={celebrate} />

            {/* ambient overlay */}
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

            {/* central box */}
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-80 max-w-3xl w-[900px] bg-white/95 rounded-3xl p-8 shadow-2xl flex gap-6 items-center">
              {/* left: hex badge */}
              <div className="w-56 h-56 flex items-center justify-center">
                <motion.div initial={{ rotateY: 0 }} animate={{ rotateY: 360 }} transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }} className="w-44 h-44 bg-gradient-to-br from-purple-600 to-blue-500 clip-hexagon shadow-2xl flex flex-col items-center justify-center text-white">
                  <div className="text-xs opacity-90">EduVerse</div>
                  <div className="text-lg font-bold mt-1">Excellent</div>
                  <div className="text-sm opacity-90">Learner</div>
                  <div className="mt-2 text-3xl">🏅</div>
                </motion.div>
              </div>

              {/* right: text */}
              <div className="flex-1">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-2">🎉 Hooray — You completed the Path!</h2>
                <p className="text-gray-700 mb-4">
                  You've mastered the fundamentals of Software Design and Modelling (SDAM):
                  structured requirements, UML diagrams, design patterns, and architecture.
                </p>

                <div className="bg-gray-50 p-4 rounded-lg border text-sm text-gray-700">
                  <div className="font-semibold mb-1">What you learned</div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>How to capture and model requirements with clarity.</li>
                    <li>Translate requirements into UML and sequence diagrams.</li>
                    <li>Apply basic design patterns and architectural thinking.</li>
                  </ul>
                </div>

                <div className="mt-6 flex gap-3">
                  <button onClick={() => { setCelebrate(false); resetAll(); }} className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold">Restart Journey</button>
                  <button onClick={() => setCelebrate(false)} className="px-4 py-2 border rounded-lg">Close</button>
                </div>
              </div>
            </motion.div>

            <style>{`
              .clip-hexagon {
                clip-path: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%);
              }
            `}</style>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  /* ---------- Render ---------- */
  return (
    <div className="w-screen h-screen relative bg-gradient-to-br from-indigo-50 via-sky-50 to-white overflow-hidden">
      {/* decorative blobs */}
      <div className="absolute -left-28 -top-24 w-96 h-96 rounded-full bg-gradient-to-br from-purple-200 to-blue-200 opacity-30 blur-3xl animate-blob" />
      <div className="absolute right-[-120px] top-28 w-96 h-96 rounded-full bg-gradient-to-br from-amber-200 to-pink-200 opacity-20 blur-2xl animate-blob animation-delay-2000" />

      {/* header/progress */}
      <div className="fixed top-6 left-6 right-6 z-40">
        <HeroHeader progress={completedCount} total={total} />
      </div>

      {/* main canvas */}
      <div className="absolute inset-0 p-8">
        <div className="relative w-full h-full rounded-3xl overflow-hidden">
          {/* subtle background */}
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-50 to-sky-50" />
          <div className="absolute inset-0 opacity-20" />

          {/* path */}
          <div className="absolute inset-0"><PathSVG /></div>

          {/* nodes */}
          {levels.map((l) => <NodeBubble key={l.id} level={l} />)}

          {/* avatar */}
          <motion.div initial={false} animate={{ left: `${avatarPos.x}%`, top: `${avatarPos.y}%` }} transition={{ type: "spring", stiffness: 160, damping: 20 }} style={{ position: "absolute", transform: "translate(-50%, -50%)" }} className="z-50">
            <motion.div animate={moving ? { rotate: [0, -8, 8, 0] } : { rotate: 0 }} transition={{ duration: 0.9 }}>
              <div className="w-20 h-20 rounded-full bg-white shadow-2xl flex items-center justify-center">
                <Avatar size={64} />
              </div>
            </motion.div>
          </motion.div>

          {/* subtle unlock sparkles */}
          {levels.map(l => l.unlocked && !l.completed ? (
            <motion.div key={`spark-${l.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, repeat: Infinity, repeatType: "mirror" }} style={{ left: `${l.x}%`, top: `${l.y - 9}%` }} className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-200 to-white rounded-full opacity-60 blur-sm" />
            </motion.div>
          ) : null)}
        </div>
      </div>

      {/* footer controls */}
      <div className="fixed bottom-6 left-6 right-6 z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm text-sm">Tip: Click an open bubble to explore the module. Use the simulator to visualise logic.</div>
          <div className="flex gap-2">
            <button onClick={resetAll} className="px-4 py-2 rounded-full border bg-white">Reset</button>
            <button onClick={() => { /* reserved */ }} className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white">Open Path Menu</button>
          </div>
        </div>
      </div>

      {/* resource panel */}
      <AnimatePresence>{active && <ResourcePanel level={active} onClose={() => setActive(null)} />}</AnimatePresence>

      {/* celebration overlay */}
      <CelebrationOverlay />

      <style jsx>{`
        .animate-blob{ animation: blob 9s infinite; }
        .animation-delay-2000{ animation-delay: 2s; }
        @keyframes blob{ 0%{ transform: translate(0,0) scale(1); } 33%{ transform: translate(20px,-10px) scale(1.06); } 66%{ transform: translate(-10px,20px) scale(0.98); } 100%{ transform: translate(0,0) scale(1); } }
      `}</style>
    </div>
  );
}