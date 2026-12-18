import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail, MapPin, Linkedin, Github, ChevronDown,
  Target, Phone, Menu, X, ArrowUpRight,
  Command, Copy, FileText, ChevronRight, Palette, SlidersHorizontal,
  Sparkles, Volume2, VolumeX
} from 'lucide-react';
import CountUp from './CountUp';
import Magnet from './Magnet';
import TiltCard from './TiltCard';
import InteractiveHeroPhoto from './InteractiveHeroPhoto';
import CareerGlobe from './CareerGlobe';
import InteractiveCore3D from './InteractiveCore3D';
import ArchitectureLab from './ArchitectureLab';
import InteractiveProjects from './InteractiveProjects';
import InteractiveTerminal from './InteractiveTerminal';
import CommandPalette from './CommandPalette';
import RoleFitMatcher from './RoleFitMatcher';
import QuestRoadmap from './QuestRoadmap';
import { playTick, playSwitch, playSuccess } from '../utils/soundFx';
import ConstellationCanvas from './ConstellationCanvas';
import StarfieldCanvas from './StarfieldCanvas';
import MatrixCanvas from './MatrixCanvas';
import WaveCanvas from './WaveCanvas';
import HexagonCanvas from './HexagonCanvas';
import RetroGridCanvas from './RetroGridCanvas';
import PlasmaCanvas from './PlasmaCanvas';
import SwarmCanvas from './SwarmCanvas';
import FlowFieldCanvas from './FlowFieldCanvas';

/* ─── Studio Themes ──────────────────────────────────────────────────────── */
const STUDIO_THEMES = [
  {
    id: 'lime',
    label: 'Kinetic Lime',
    accent: '#C8FF00',
    accent2: '#34D399',
    accentRgb: [0.78, 1.0, 0.0],
    accentText: '#090A0D',
    glow: 'rgba(200, 255, 0, 0.18)',
    border: 'rgba(200, 255, 0, 0.32)',
  },
  {
    id: 'amber',
    label: 'Cyber Amber',
    accent: '#FF6B2B',
    accent2: '#FBBF24',
    accentRgb: [1.0, 0.42, 0.17],
    accentText: '#090A0D',
    glow: 'rgba(255, 107, 43, 0.2)',
    border: 'rgba(255, 107, 43, 0.35)',
  },
  {
    id: 'cyan',
    label: 'Arctic Cyan',
    accent: '#22D3EE',
    accent2: '#60A5FA',
    accentRgb: [0.13, 0.83, 0.93],
    accentText: '#06090E',
    glow: 'rgba(34, 211, 238, 0.2)',
    border: 'rgba(34, 211, 238, 0.35)',
  },
  {
    id: 'violet',
    label: 'Obsidian Violet',
    accent: '#A78BFA',
    accent2: '#67E8F9',
    accentRgb: [0.65, 0.55, 0.98],
    accentText: '#090A0D',
    glow: 'rgba(167, 139, 250, 0.22)',
    border: 'rgba(167, 139, 250, 0.35)',
  },
];

const CANVAS_THEMES = [
  { id: 'constellation', label: 'Constellation', icon: '✨', Component: ConstellationCanvas },
  { id: 'starfield', label: 'Starfield 3D', icon: '🚀', Component: StarfieldCanvas },
  { id: 'matrix', label: 'Matrix Rain', icon: '💻', Component: MatrixCanvas },
  { id: 'wave', label: 'Wave Motion', icon: '🌊', Component: WaveCanvas },
  { id: 'hexagon', label: 'Cyber Hex', icon: '🔷', Component: HexagonCanvas },
  { id: 'retrogrid', label: 'Retro Grid', icon: '🕹️', Component: RetroGridCanvas },
  { id: 'plasma', label: 'Plasma Flow', icon: '🔮', Component: PlasmaCanvas },
  { id: 'swarm', label: 'Particle Swarm', icon: '⚡', Component: SwarmCanvas },
  { id: 'flowfield', label: 'Flow Field', icon: '🍃', Component: FlowFieldCanvas },
];

const HERO_LENSES = [
  {
    id: 'frontend',
    label: 'Frontend Systems',
    headline: 'High-throughput React micro-frontends & zero-friction UI architecture.',
    metrics: [
      { val: '+27%', lbl: 'Agent Productivity' },
      { val: '50K/day', lbl: 'Prior-Auth Tasks' },
      { val: '-90%', lbl: 'Manual Regression' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Cloud',
    headline: 'Spring Boot error contracts, direct browser APIs & leaner AWS EC2 footprints.',
    metrics: [
      { val: '-20%', lbl: 'AWS EC2 Cost' },
      { val: '-30%', lbl: 'Prod Incidents' },
      { val: '+34%', lbl: 'Payer Automation' },
    ],
  },
  {
    id: 'leadership',
    label: 'Scrum & Mentorship',
    headline: 'Unblocking cross-functional squads, raising PR quality & shipping predictably.',
    metrics: [
      { val: '5+ Yrs', lbl: 'Production Exp' },
      { val: 'GATE ×3', lbl: 'CS Qualified' },
      { val: '2–3K', lbl: 'Daily Active Users' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Spec-Driven',
    headline: 'Shipping faster with Claude Code, OpenAI Codex, OpenSpec & reusable AI Agent Skills.',
    metrics: [
      { val: 'Claude', lbl: 'Agentic Coding' },
      { val: 'Codex', lbl: 'CLI & PR Synthesis' },
      { val: 'OpenSpec', lbl: 'Spec-Driven Dev' },
    ],
  },
];

const SKILLS_DATA = [
  { name: 'Claude Code', cat: 'ai', level: 'Expert', note: 'Agentic multi-file engineering, codebase refactors & CLI workflows' },
  { name: 'OpenAI Codex', cat: 'ai', level: 'Advanced', note: 'Autonomous task execution, PR synthesis & test generation' },
  { name: 'OpenSpec', cat: 'ai', level: 'Advanced', note: 'Spec-driven development & structured AI change proposals' },
  { name: 'AI Agent Skills', cat: 'ai', level: 'Expert', note: 'Custom SKILL.md toolkits, prompt engineering & agent orchestration' },
  { name: 'React', cat: 'frontend', level: 'Expert', note: 'Micro-frontends, Z-pattern UX & hooks architecture' },
  { name: 'JavaScript (ES6+)', cat: 'frontend', level: 'Expert', note: 'Async state orchestration & performance tuning' },
  { name: 'Redux', cat: 'frontend', level: 'Advanced', note: 'Predictable enterprise workflow state trees' },
  { name: 'HTML5 / CSS3', cat: 'frontend', level: 'Expert', note: 'Responsive layouts, grid systems & motion' },
  { name: 'SAP UI5', cat: 'frontend', level: 'Proficient', note: 'Enterprise custom apps built at SAP Labs' },
  { name: 'Java Spring Boot', cat: 'backend', level: 'Advanced', note: 'Microservices & custom REST error contracts' },
  { name: 'REST APIs', cat: 'backend', level: 'Expert', note: 'Direct browser gateways & schema contracts' },
  { name: 'Microservices', cat: 'backend', level: 'Advanced', note: 'Scalable healthcare authorization services' },
  { name: 'PostgreSQL', cat: 'backend', level: 'Proficient', note: 'Relational modeling & query optimization' },
  { name: 'AWS (EC2)', cat: 'cloud', level: 'Advanced', note: 'Cut EC2 costs 20% via lightweight UI shells' },
  { name: 'Docker', cat: 'cloud', level: 'Proficient', note: 'Containerized local & CI build pipelines' },
  { name: 'GitHub & CI/CD', cat: 'cloud', level: 'Expert', note: 'PR reviews, release gates & automation' },
  { name: 'JIRA / Scrum Master', cat: 'core', level: 'Expert', note: 'Scrum Master since Nov 2024 · sprint delivery' },
  { name: 'DSA & Algorithms', cat: 'core', level: 'Strong', note: 'GATE ×3 qualified · active on LeetCode' },
];

const EXPERIENCES = [
  {
    id: 'smts',
    title: 'Senior Member of Technical Staff',
    company: 'Athenahealth',
    period: 'Apr 2025 – Present',
    location: 'Chennai, India',
    tag: 'Current Role',
    impact: '50K Tasks/Day · -30% Prod Issues',
    desc: [
      'Owned and designed critical UI services supporting prior-authorization workflows used by 2–3K daily users handling ~50K tasks per day.',
      'Designed scalable REST API error-handling contracts enabling backend-driven custom error codes and dynamic UI error rendering.',
      'Implemented monitoring and safety nets that reduced production issues by ~30%.',
      'Acted as subject-matter expert across frontend and backend services, mentoring engineers and reviewing designs and pull requests.',
      'Scrum Master (Nov 2024 – Present) — Led sprint planning, reviews, retrospectives, sprint demos, and facilitated cross-team collaboration and delivery.',
    ],
  },
  {
    id: 'mts',
    title: 'Member of Technical Staff',
    company: 'Athenahealth',
    period: 'Mar 2021 – Mar 2025',
    location: 'Chennai, India',
    tag: '4 Yrs Scale',
    impact: '+27% Productivity · -20% EC2 Cost',
    desc: [
      'Owned and revamped AuthOps UI end-to-end, introducing Z-pattern UI design and improving productivity by ~27%.',
      'Removed backend-for-frontend dependency by enabling direct browser-based API calls.',
      'Reduced AWS EC2 infrastructure cost by ~20% via migration to lightweight micro-frontend architecture.',
      'Designed a configuration-driven data-enrichment UI framework enabling payer-specific workflows without code duplication, increasing automation by 34% and significantly reducing manual initiation, agent follow-ups, and prior authorization effort.',
      'Designed automation test scenarios reducing manual regression testing effort by ~90%.',
    ],
  },
  {
    id: 'cerner',
    title: 'Software Engineer',
    company: 'Oracle Cerner',
    period: 'Nov 2020 – Mar 2021',
    location: 'Bangalore, India',
    tag: 'Healthcare UI',
    impact: 'Reusable Component Systems',
    desc: [
      'Developed reusable React components for healthcare applications in collaboration with product and design teams.',
    ],
  },
  {
    id: 'k12',
    title: 'Software Engineer',
    company: 'K12 Techno Solutions',
    period: 'Apr 2020 – Aug 2020',
    location: 'Bangalore, India',
    tag: 'EdTech ERP',
    impact: 'letsEduvate Platform',
    desc: [
      'Built frontend pages in React, Material UI, HTML and CSS for letsEduvate, a school ERP and learning platform.',
    ],
  },
  {
    id: 'sap',
    title: 'IXP Intern',
    company: 'SAP Labs',
    period: 'Aug 2018 – Jul 2019',
    location: 'Bangalore, India',
    tag: 'Enterprise',
    impact: 'SAP UI5 Custom Dev',
    desc: [
      'Built enterprise-grade applications using SAP UI5 as part of a custom development team.',
    ],
  },
  {
    id: 'quest',
    title: 'Competitive Exam Preparation',
    company: 'Career Growth Phase',
    period: 'Jun 2014 – Jul 2017',
    location: 'India',
    tag: 'RPG Quest',
    impact: 'GATE ×3 · CGPSC · NIT Seat',
    milestone: true,
    desc: [
      'Dedicated this period to competitive exam preparation — cleared GATE three consecutive years and passed the CGPSC State Lecturer exam, reaching the final interview round.',
      'Secured admission to M.Tech (Software Engineering) at MNNIT Allahabad, one of India’s premier NITs.',
    ],
  },
  {
    id: 'tcs',
    title: 'Systems Engineer',
    company: 'Tata Consultancy Services',
    period: 'Oct 2011 – Jun 2014',
    location: 'Bangalore, India',
    tag: 'Foundation',
    impact: 'Code Refactoring & QA',
    desc: [
      'Fixed defects and participated in code reviews on client projects.',
      'Refactored existing codebase to support reuse across ongoing projects.',
    ],
  },
];

/* ─── Scramble Text Component ────────────────────────────────────────────── */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*';
const ScrambleName = ({ text }) => {
  const [output, setOutput] = useState(text);
  const timerRef = useRef(null);

  const runScramble = useCallback(() => {
    let iter = 0;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setOutput(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iter) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      iter += 0.45;
      if (iter >= text.length) {
        clearInterval(timerRef.current);
        setOutput(text);
      }
    }, 26);
  }, [text]);

  useEffect(() => {
    runScramble();
    return () => clearInterval(timerRef.current);
  }, [runScramble]);

  return (
    <span
      onMouseEnter={runScramble}
      onClick={runScramble}
      className="scramble-target"
      title="Hover or click to re-scramble"
    >
      {output}
    </span>
  );
};

/* ─── Live IST Clock ─────────────────────────────────────────────────────── */
const LiveISTClock = () => {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      try {
        const str = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(str);
      } catch {
        setTime('IST');
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>CHENNAI · {time} IST</span>;
};

/* ─── Interactive Contribution Grid (GitHub) ──────────────────────────────── */
const ContributionGrid = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCell, setHoveredCell] = useState(null);
  const animRef = useRef(null);
  const startTimeRef = useRef(null);

  const gridData = useRef(null);
  if (!gridData.current) {
    const weeks = 52;
    const days = 7;
    const data = [];
    for (let w = 0; w < weeks; w++) {
      const week = [];
      for (let d = 0; d < days; d++) {
        const base = Math.random();
        let level = 0;
        if (base > 0.62) level = 1;
        if (base > 0.76) level = 2;
        if (base > 0.87) level = 3;
        if (base > 0.94) level = 4;
        if (w > 38 && Math.random() > 0.42) level = Math.min(4, level + 1);
        week.push(level);
      }
      data.push(week);
    }
    gridData.current = data;
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const CELL_SIZE = 13;
  const GAP = 3;
  const WEEKS = 52;
  const DAYS = 7;

  useEffect(() => {
    if (!isVisible || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const totalW = WEEKS * (CELL_SIZE + GAP) - GAP;
    const totalH = DAYS * (CELL_SIZE + GAP) - GAP;

    canvas.width = totalW * dpr;
    canvas.height = totalH * dpr;
    canvas.style.width = `${totalW}px`;
    canvas.style.height = `${totalH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    startTimeRef.current = performance.now();

    const style = getComputedStyle(document.documentElement);
    const accentHex = style.getPropertyValue('--accent').trim() || '#C8FF00';

    const draw = (timestamp) => {
      const elapsed = timestamp - startTimeRef.current;
      ctx.clearRect(0, 0, totalW, totalH);
      const data = gridData.current;

      for (let w = 0; w < WEEKS; w++) {
        for (let d = 0; d < DAYS; d++) {
          const level = data[w][d];
          const x = w * (CELL_SIZE + GAP);
          const y = d * (CELL_SIZE + GAP);
          const cellDelay = w * 22;
          const progress = Math.min(1, Math.max(0, (elapsed - cellDelay) / 420));
          const eased = 1 - Math.pow(1 - progress, 3);
          if (eased <= 0) continue;

          ctx.save();
          if (level === 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.04)';
            ctx.globalAlpha = eased;
          } else {
            ctx.fillStyle = accentHex;
            ctx.globalAlpha = eased * [0.04, 0.28, 0.5, 0.74, 0.96][level];
          }

          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(x, y, CELL_SIZE, CELL_SIZE, 2.5);
          } else {
            ctx.rect(x, y, CELL_SIZE, CELL_SIZE);
          }
          ctx.fill();
          ctx.restore();
        }
      }

      if (elapsed < 2600) {
        animRef.current = requestAnimationFrame(draw);
      }
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isVisible]);

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const w = Math.floor(x / (CELL_SIZE + GAP));
    const d = Math.floor(y / (CELL_SIZE + GAP));
    if (w >= 0 && w < WEEKS && d >= 0 && d < DAYS) {
      const level = gridData.current[w][d];
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      setHoveredCell({
        week: w + 1,
        day: dayNames[d],
        intensity: ['Quiet day', '1–2 commits', '3–5 commits', '6–9 commits', 'High-velocity sprint'][level],
      });
    } else {
      setHoveredCell(null);
    }
  };

  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];

  return (
    <div ref={containerRef} className="gh-contrib-grid-wrap">
      <div className="gh-contrib-months">
        {months.map((m, i) => (
          <span
            key={m + i}
            className="gh-contrib-month"
            style={{ left: `${i * (52 / 12) * (CELL_SIZE + GAP)}px` }}
          >
            {m}
          </span>
        ))}
      </div>
      <div className="gh-contrib-canvas-row">
        <div className="gh-contrib-days">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredCell(null)}
          className="gh-contrib-canvas"
          style={{ cursor: 'crosshair' }}
        />
      </div>
      <div className="gh-contrib-bottom-bar">
        <div className="gh-contrib-hover-readout">
          {hoveredCell
            ? `Week ${hoveredCell.week} · ${hoveredCell.day}: ${hoveredCell.intensity}`
            : 'Hover cells to inspect weekly sprint cadence'}
        </div>
        <div className="gh-contrib-legend">
          <span className="gh-contrib-legend-label">Less</span>
          {[0.05, 0.28, 0.5, 0.74, 0.96].map((op, idx) => (
            <div
              key={idx}
              className="gh-contrib-legend-cell"
              style={{
                background: idx === 0 ? 'rgba(255,255,255,0.05)' : 'var(--accent)',
                opacity: idx === 0 ? 1 : op,
              }}
            />
          ))}
          <span className="gh-contrib-legend-label">More</span>
        </div>
      </div>
    </div>
  );
};

/* ─── GitHub Live Dashboard ──────────────────────────────────────────────── */
const LANG_COLORS = {
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Python: '#3776AB',
  Java: '#ED8B00',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Shell: '#89E051',
};

const GitHubStatsCard = () => {
  const [stats, setStats] = useState(null);
  const [langs, setLangs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const username = 'ashishumrey009';
    const fetchStats = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
        ]);
        if (!userRes.ok || !reposRes.ok) throw new Error('API error');
        const user = await userRes.json();
        const repos = await reposRes.json();

        const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        const langMap = {};
        repos.forEach((r) => {
          if (r.language) langMap[r.language] = (langMap[r.language] || 0) + 1;
        });
        const sortedLangs = Object.entries(langMap).sort((a, b) => b[1] - a[1]).slice(0, 6);
        const total = sortedLangs.reduce((s, [, c]) => s + c, 0);
        const langData = sortedLangs.map(([name, count]) => ({
          name,
          pct: Math.round((count / total) * 100),
          color: LANG_COLORS[name] || 'var(--accent)',
        }));

        setStats({
          repos: user.public_repos,
          followers: user.followers,
          following: user.following,
          stars: totalStars,
        });
        setLangs(langData);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="gh-card">
      <div className="gh-topbar">
        <div className="gh-dots">
          <span style={{ background: '#FF5F57' }} />
          <span style={{ background: '#FEBC2E' }} />
          <span style={{ background: '#28C840' }} />
        </div>
        <div className="gh-topbar-title">
          <Github size={13} />
          <span>github.com/ashishumrey009 — live telemetry</span>
        </div>
        <a
          href="https://github.com/ashishumrey009"
          target="_blank"
          rel="noopener noreferrer"
          className="gh-link"
        >
          Profile <ArrowUpRight size={13} />
        </a>
      </div>

      <div className="gh-body">
        {loading && (
          <div className="gh-loading">$ fetching live github metrics...</div>
        )}
        {error && (
          <div className="gh-loading">
            GitHub API rate limit reached —{' '}
            <a href="https://github.com/ashishumrey009" target="_blank" rel="noopener noreferrer">
              view live profile →
            </a>
          </div>
        )}
        {stats && !loading && (
          <>
            <div className="gh-stats-row">
              {[
                { val: stats.repos, lbl: 'Public Repos' },
                { val: stats.stars, lbl: 'Total Stars' },
                { val: stats.followers, lbl: 'Followers' },
                { val: stats.following, lbl: 'Following' },
              ].map((s) => (
                <div key={s.lbl} className="gh-stat-chip">
                  <div className="gh-stat-val">
                    <CountUp from={0} to={s.val} duration={1.4} />
                  </div>
                  <div className="gh-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>

            {langs.length > 0 && (
              <>
                <div className="gh-langs-title">Language Distribution</div>
                <div className="gh-lang-bar-wrap">
                  {langs.map((l) => (
                    <div
                      key={l.name}
                      className="gh-lang-segment"
                      style={{ flex: l.pct, background: l.color }}
                      title={`${l.name}: ${l.pct}%`}
                    />
                  ))}
                </div>
                <div className="gh-lang-list">
                  {langs.map((l) => (
                    <span key={l.name} className="gh-lang-pill">
                      <span className="gh-lang-dot" style={{ background: l.color }} />
                      {l.name} <span className="gh-lang-pct">{l.pct}%</span>
                    </span>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      <div className="gh-contrib-wrap">
        <ContributionGrid />
      </div>

      <div className="gh-footer">
        <span>Most daily production commits live inside private enterprise repos at Athenahealth.</span>
      </div>
    </div>
  );
};

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

  .studio-root {
    --bg-0: #07080B;
    --bg-1: #0D0F14;
    --bg-2: #13161E;
    --surface: rgba(255, 255, 255, 0.028);
    --surface-hi: rgba(255, 255, 255, 0.055);
    --border: rgba(255, 255, 255, 0.08);
    --border-hi: rgba(255, 255, 255, 0.16);
    --text: #F4F4F0;
    --muted: #8B92A5;
    --faint: #51586B;
    --heading-font: 'Outfit', sans-serif;
    --serif-font: 'Instrument Serif', Georgia, serif;
    --mono-font: 'JetBrains Mono', monospace;
    min-height: 100vh;
    background: var(--bg-0);
    color: var(--text);
    font-family: var(--heading-font);
    position: relative;
    overflow-x: hidden;
  }

  /* Architectural grid + pointer radial spotlight */
  .studio-grid-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background-image:
      linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: radial-gradient(ellipse 85% 75% at 50% 25%, black 30%, transparent 100%);
  }
  .studio-spotlight {
    position: fixed;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    transition: background 0.12s linear;
  }

  .studio-progress {
    position: fixed;
    top: 0;
    left: 0;
    height: 2px;
    background: var(--accent);
    box-shadow: 0 0 12px var(--accent-glow);
    z-index: 1200;
    transition: width 0.08s linear;
  }

  @keyframes conic-spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  /* ── Top Spatial Nav ── */
  .top-nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 500;
    padding: 16px 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    transition: background 0.3s ease, border-color 0.3s ease, padding 0.3s ease;
    border-bottom: 1px solid transparent;
  }
  .top-nav.scrolled {
    padding: 11px 32px;
    background: rgba(7, 8, 11, 0.84);
    backdrop-filter: blur(20px);
    border-bottom-color: var(--border);
  }
  .nav-brand {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .nav-monogram {
    font-weight: 900;
    font-size: 1.15rem;
    letter-spacing: -0.04em;
    color: var(--text);
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .nav-monogram-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 10px var(--accent);
  }
  .nav-clock {
    font-family: var(--mono-font);
    font-size: 0.7rem;
    color: var(--muted);
    letter-spacing: 0.06em;
    padding-left: 14px;
    border-left: 1px solid var(--border);
  }
  .nav-center {
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 4px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border);
  }
  .nav-pill {
    padding: 7px 14px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 500;
    color: var(--muted);
    background: transparent;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .nav-pill:hover { color: var(--text); }
  .nav-pill.active {
    background: var(--accent);
    color: var(--accent-text);
    font-weight: 700;
  }
  .nav-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .cmd-trigger-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 12px;
    border-radius: 10px;
    background: var(--surface-hi);
    border: 1px solid var(--border);
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .cmd-trigger-btn:hover {
    color: var(--text);
    border-color: var(--accent-border);
  }
  .nav-resume-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 10px;
    border: 1px solid var(--border-hi);
    color: var(--text);
    font-size: 0.78rem;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.2s ease;
  }
  .nav-resume-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .nav-hire-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 10px;
    background: var(--accent);
    color: var(--accent-text);
    font-size: 0.78rem;
    font-weight: 700;
    text-decoration: none;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .nav-hire-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 24px var(--accent-glow);
  }
  .mobile-toggle {
    display: none;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface-hi);
    color: var(--text);
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .mobile-drawer {
    position: fixed;
    top: 66px;
    left: 16px;
    right: 16px;
    z-index: 499;
    background: rgba(13, 15, 20, 0.97);
    backdrop-filter: blur(24px);
    border: 1px solid var(--border-hi);
    border-radius: 16px;
    padding: 14px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .mobile-drawer button {
    padding: 11px;
    border-radius: 10px;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--muted);
    font-weight: 600;
    font-size: 0.82rem;
    text-align: left;
    cursor: pointer;
  }
  .mobile-drawer button.active {
    background: var(--accent);
    color: var(--accent-text);
    border-color: var(--accent);
  }

  /* ── Asymmetric Spatial Hero ── */
  .hero-wrap {
    position: relative;
    z-index: 2;
    max-width: 1200px;
    margin: 0 auto;
    padding: 124px 28px 72px;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: 1.18fr 0.82fr;
    gap: 44px;
    align-items: center;
  }
  .hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 6px 14px;
    border-radius: 999px;
    border: 1px solid var(--accent-border);
    background: rgba(255, 255, 255, 0.03);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    color: var(--accent);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 20px;
  }
  .hero-pulse {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #10B981;
    box-shadow: 0 0 10px #10B981;
  }
  .hero-h1 {
    font-size: clamp(2.8rem, 6vw, 5.1rem);
    font-weight: 900;
    line-height: 0.94;
    letter-spacing: -0.045em;
    margin-bottom: 14px;
  }
  .scramble-target {
    cursor: pointer;
    display: inline-block;
    background: linear-gradient(120deg, var(--text) 40%, var(--accent) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hero-serif-sub {
    font-family: var(--serif-font);
    font-style: italic;
    font-size: clamp(1.45rem, 2.8vw, 2.2rem);
    font-weight: 400;
    color: var(--muted);
    margin-bottom: 22px;
    line-height: 1.15;
  }
  .hero-serif-sub strong {
    color: var(--accent);
    font-weight: 400;
  }

  .lens-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 16px;
  }
  .lens-tab {
    padding: 7px 14px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .lens-tab:hover { color: var(--text); border-color: var(--border-hi); }
  .lens-tab.active {
    background: var(--accent);
    color: var(--accent-text);
    border-color: var(--accent);
    font-weight: 700;
  }
  .lens-card {
    padding: 20px;
    border-radius: 16px;
    border: 1px solid var(--border);
    background: rgba(13, 15, 20, 0.78);
    backdrop-filter: blur(16px);
    margin-bottom: 24px;
  }
  .lens-headline {
    font-size: 0.96rem;
    line-height: 1.55;
    color: var(--text);
    margin-bottom: 16px;
  }
  .lens-metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .lens-metric-cell {
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border);
  }
  .lens-metric-val {
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--accent);
    letter-spacing: -0.02em;
  }
  .lens-metric-lbl {
    font-family: var(--mono-font);
    font-size: 0.66rem;
    color: var(--muted);
    margin-top: 2px;
  }

  .hero-cta-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
  }
  .btn-accent {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 22px;
    border-radius: 12px;
    background: var(--accent);
    color: var(--accent-text);
    font-weight: 700;
    font-size: 0.86rem;
    border: none;
    text-decoration: none;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .btn-accent:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px var(--accent-glow);
  }
  .btn-outline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 18px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--border-hi);
    color: var(--text);
    font-weight: 600;
    font-size: 0.84rem;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .btn-outline:hover {
    border-color: var(--accent);
    color: var(--accent);
    transform: translateY(-2px);
  }

  .hero-social-strip {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .social-chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 12px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-size: 0.76rem;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.2s ease;
  }
  .social-chip:hover {
    color: var(--text);
    border-color: var(--accent-border);
    transform: translateY(-2px);
  }

  /* ── Right Spatial Interactive Deck ── */
  .spatial-deck {
    border-radius: 22px;
    border: 1px solid var(--border-hi);
    background: rgba(13, 15, 20, 0.88);
    backdrop-filter: blur(24px);
    padding: 18px;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
  }
  .deck-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 14px;
    margin-bottom: 16px;
    border-bottom: 1px solid var(--border);
  }
  .deck-mode-switch {
    display: inline-flex;
    padding: 3px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--border);
    gap: 4px;
  }
  .deck-mode-btn {
    padding: 6px 12px;
    border-radius: 7px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.7rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .deck-mode-btn.active {
    background: var(--accent);
    color: var(--accent-text);
  }
  .deck-coords {
    font-family: var(--mono-font);
    font-size: 0.66rem;
    color: var(--faint);
  }
  .deck-stage {
    min-height: 365px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  /* 3D Holographic Portrait */
  .portrait-stage {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    padding: 12px 0 4px;
  }
  .portrait-gimbal-wrap {
    width: clamp(190px, 22vw, 224px);
    height: clamp(190px, 22vw, 224px);
    perspective: 1100px;
    position: relative;
  }
  .portrait-gimbal {
    width: 100%;
    height: 100%;
    position: relative;
    transform-style: preserve-3d;
    transition: scale 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
    will-change: transform;
  }
  .portrait-ambient {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    filter: blur(22px);
    pointer-events: none;
  }
  .portrait-ring {
    position: absolute;
    inset: -5px;
    border-radius: 50%;
    padding: 2.5px;
    animation: conic-spin 14s linear infinite;
    opacity: 0.88;
    pointer-events: none;
  }
  .portrait-frame {
    position: absolute;
    inset: 3px;
    border-radius: 50%;
    overflow: hidden;
    background: var(--bg-0);
    transform: translateZ(42px);
    box-shadow: inset 0 0 22px rgba(0, 0, 0, 0.75), 0 18px 36px rgba(0, 0, 0, 0.65);
  }
  .portrait-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 18%;
    display: block;
    transition: transform 0.08s linear;
  }
  .portrait-glare {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    mix-blend-mode: overlay;
    pointer-events: none;
  }
  .portrait-badge {
    position: absolute;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 11px;
    border-radius: 999px;
    background: rgba(11, 13, 18, 0.9);
    backdrop-filter: blur(12px);
    border: 1px solid;
    font-family: var(--mono-font);
    font-size: 0.66rem;
    font-weight: 600;
    white-space: nowrap;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55);
    pointer-events: none;
  }
  .portrait-badge.top-right { top: -8px; right: -22px; }
  .portrait-badge.bottom-left { bottom: -6px; left: -22px; }
  .portrait-badge-dot { width: 6px; height: 6px; border-radius: 50%; }
  .portrait-caption {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 14px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.025);
    border: 1px solid var(--border);
    font-family: var(--mono-font);
    font-size: 0.68rem;
    color: var(--muted);
  }

  /* WebGL 3D Core */
  .core3d-wrap { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .core3d-canvas-box { width: 100%; height: 295px; cursor: grab; }
  .core3d-canvas-box:active { cursor: grabbing; }
  .core3d-controls { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }

  /* Globe Styling */
  .globe-stage { width: 100%; }
  .globe-canvas-shell { position: relative; margin-bottom: 12px; }
  .globe-drag-hint {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-family: var(--mono-font);
    font-size: 0.68rem;
    color: var(--muted);
    margin-top: 4px;
  }
  .globe-city-pills {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
    margin-bottom: 12px;
  }
  .globe-city-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 5px 10px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.68rem;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .globe-city-btn:hover { color: var(--text); border-color: var(--border-hi); }
  .globe-city-btn.active {
    background: var(--accent);
    color: var(--accent-text);
    border-color: var(--accent);
    font-weight: 700;
  }
  .globe-info-box {
    padding: 12px 14px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border);
  }
  .globe-info-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
  }
  .globe-info-city {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--text);
  }
  .globe-info-years {
    font-family: var(--mono-font);
    font-size: 0.68rem;
    color: var(--accent);
  }
  .globe-info-role { font-size: 0.82rem; font-weight: 600; color: var(--text); }
  .globe-info-sub { font-size: 0.74rem; color: var(--muted); margin-top: 2px; }

  /* ── Ticker Marquee ── */
  .ticker-bar {
    position: relative;
    z-index: 2;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--bg-1);
    overflow: hidden;
  }
  .ticker-track {
    display: flex;
    width: max-content;
    padding: 14px 0;
    animation: ticker-scroll 30s linear infinite;
  }
  .ticker-track:hover { animation-play-state: paused; }
  @keyframes ticker-scroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  .ticker-item {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 0 26px;
    font-family: var(--mono-font);
    font-size: 0.76rem;
    color: var(--muted);
    white-space: nowrap;
  }
  .ticker-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--accent);
  }

  /* ── Section Commons ── */
  .section-shell {
    position: relative;
    z-index: 2;
    padding: 96px 28px;
  }
  .section-shell.alt {
    background: var(--bg-1);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .section-inner {
    max-width: 1120px;
    margin: 0 auto;
  }
  .sec-kicker {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--mono-font);
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 12px;
  }
  .sec-kicker-line {
    width: 24px;
    height: 1px;
    background: var(--accent);
  }
  .sec-heading {
    font-size: clamp(2rem, 4.2vw, 3.2rem);
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 1.05;
    margin-bottom: 14px;
  }
  .sec-heading em {
    font-family: var(--serif-font);
    font-style: italic;
    font-weight: 400;
    color: var(--accent);
  }
  .sec-lead {
    color: var(--muted);
    font-size: 0.98rem;
    line-height: 1.65;
    max-width: 580px;
    margin-bottom: 36px;
  }

  /* ── Architecture Lab ── */
  .arch-lab {
    border-radius: 20px;
    border: 1px solid var(--border-hi);
    background: rgba(13, 15, 20, 0.9);
    padding: 24px;
    margin-bottom: 44px;
  }
  .arch-lab-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 20px;
  }
  .arch-lab-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--mono-font);
    font-size: 0.72rem;
    color: var(--accent);
    letter-spacing: 0.08em;
  }
  .arch-mode-toggle {
    display: inline-flex;
    padding: 3px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--border);
    gap: 4px;
  }
  .arch-mode-toggle button {
    padding: 6px 12px;
    border-radius: 7px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.7rem;
    cursor: pointer;
    transition: all 0.2s;
  }
  .arch-mode-toggle button.active {
    background: var(--accent);
    color: var(--accent-text);
    font-weight: 700;
  }
  .arch-pipeline {
    display: flex;
    align-items: stretch;
    gap: 8px;
    margin-bottom: 20px;
    overflow-x: auto;
    padding-bottom: 4px;
  }
  .arch-node-btn {
    flex: 1;
    min-width: 175px;
    text-align: left;
    padding: 14px;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .arch-node-btn:hover { border-color: var(--border-hi); transform: translateY(-2px); }
  .arch-node-btn.active {
    border-color: var(--accent);
    background: rgba(255, 255, 255, 0.05);
    box-shadow: 0 0 0 1px var(--accent-border), 0 12px 30px rgba(0, 0, 0, 0.35);
  }
  .arch-node-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  .arch-node-step {
    font-family: var(--mono-font);
    font-size: 0.68rem;
    color: var(--faint);
  }
  .arch-node-metric {
    font-family: var(--mono-font);
    font-size: 0.76rem;
    font-weight: 700;
    color: var(--accent);
  }
  .arch-node-title {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 0.88rem;
    font-weight: 700;
    margin-bottom: 4px;
  }
  .arch-node-sub { font-size: 0.72rem; color: var(--muted); }
  .arch-connector {
    display: flex;
    align-items: center;
    color: var(--faint);
    flex-shrink: 0;
  }

  .arch-stage {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 20px;
    padding: 20px;
    border-radius: 16px;
    border: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.02);
  }
  .arch-layer-tag {
    font-family: var(--mono-font);
    font-size: 0.7rem;
    color: var(--accent);
    margin-bottom: 6px;
  }
  .arch-stage-title {
    font-size: 1.25rem;
    font-weight: 800;
    margin-bottom: 10px;
  }
  .arch-stage-summary {
    font-size: 0.88rem;
    color: var(--muted);
    line-height: 1.65;
    margin-bottom: 16px;
  }
  .arch-diff-box {
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: var(--bg-0);
  }
  .arch-diff-label {
    font-family: var(--mono-font);
    font-size: 0.65rem;
    color: var(--faint);
    margin-bottom: 4px;
  }
  .arch-diff-text { font-size: 0.82rem; font-weight: 600; }
  .arch-diff-text.after { color: var(--accent); }
  .arch-diff-text.before { color: #F87171; }

  .arch-stage-right {
    border-radius: 12px;
    border: 1px solid var(--border);
    background: var(--bg-0);
    padding: 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .arch-sim-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: var(--mono-font);
    font-size: 0.66rem;
    color: var(--muted);
    padding-bottom: 10px;
    border-bottom: 1px solid var(--border);
    margin-bottom: 12px;
  }
  .arch-sim-stat { color: var(--accent); }
  .z-pattern-grid {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 8px;
    align-items: center;
    margin-bottom: 12px;
  }
  .z-step {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 0.74rem;
    font-weight: 600;
    text-align: center;
  }
  .z-step.highlight {
    border-color: var(--accent);
    color: var(--accent);
  }
  .z-arrow, .z-diag {
    color: var(--accent);
    font-family: var(--mono-font);
    text-align: center;
  }
  .z-diag { grid-column: 1 / -1; }
  .arch-sim-note { font-size: 0.76rem; color: var(--muted); line-height: 1.5; }
  .nobff-flow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 14px;
    flex-wrap: wrap;
  }
  .flow-box {
    padding: 10px 12px;
    border-radius: 9px;
    border: 1px solid var(--border-hi);
    background: var(--surface);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    transition: all 0.25s ease;
  }
  .flow-box.pulse {
    border-color: var(--accent);
    box-shadow: 0 0 18px var(--accent-glow);
    color: var(--accent);
  }
  .flow-arrow { font-family: var(--mono-font); font-size: 0.72rem; color: var(--accent); }
  .arch-sim-action {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 8px 14px;
    border-radius: 8px;
    background: var(--accent);
    color: var(--accent-text);
    border: none;
    font-family: var(--mono-font);
    font-size: 0.72rem;
    font-weight: 700;
    cursor: pointer;
  }
  .payer-tabs { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; }
  .payer-tab {
    padding: 5px 11px;
    border-radius: 7px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.7rem;
    cursor: pointer;
  }
  .payer-tab.active {
    border-color: var(--accent);
    color: var(--accent);
    background: rgba(255, 255, 255, 0.05);
  }
  .payer-meta {
    display: flex;
    justify-content: space-between;
    font-family: var(--mono-font);
    font-size: 0.68rem;
    color: var(--accent);
    margin-bottom: 8px;
  }
  .payer-fields { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .payer-field-chip {
    padding: 4px 9px;
    border-radius: 6px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-size: 0.72rem;
  }
  .err-code-row {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #FBBF24;
    font-family: var(--mono-font);
    font-size: 0.74rem;
    margin-bottom: 6px;
  }
  .err-msg { font-size: 0.78rem; color: var(--muted); margin-bottom: 10px; line-height: 1.5; }
  .err-action-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    border-radius: 7px;
    background: rgba(16, 185, 129, 0.12);
    color: #34D399;
    font-family: var(--mono-font);
    font-size: 0.7rem;
  }

  /* ── Interactive Skills Matrix ── */
  .skills-header-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 18px;
  }
  .skills-filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .skills-filter-btn {
    padding: 6px 13px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    cursor: pointer;
    transition: all 0.2s;
  }
  .skills-filter-btn.active {
    background: var(--accent);
    color: var(--accent-text);
    border-color: var(--accent);
    font-weight: 700;
  }
  .skills-matrix {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));
    gap: 10px;
  }
  .skill-card {
    padding: 14px 16px;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--surface);
    transition: border-color 0.2s ease, transform 0.2s ease;
  }
  .skill-card:hover {
    border-color: var(--accent-border);
    transform: translateY(-2px);
  }
  .skill-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 5px;
  }
  .skill-card-name { font-weight: 700; font-size: 0.9rem; }
  .skill-card-lvl {
    font-family: var(--mono-font);
    font-size: 0.65rem;
    color: var(--accent);
    padding: 2px 7px;
    border-radius: 999px;
    border: 1px solid var(--accent-border);
  }
  .skill-card-note { font-size: 0.76rem; color: var(--muted); line-height: 1.45; }

  /* ── Interactive Experience Explorer ── */
  .exp-top-controls {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 28px;
  }
  .exp-view-switch {
    display: inline-flex;
    padding: 4px;
    border-radius: 10px;
    background: var(--bg-0);
    border: 1px solid var(--border);
    gap: 4px;
  }
  .exp-view-switch button {
    padding: 7px 14px;
    border-radius: 7px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    cursor: pointer;
  }
  .exp-view-switch button.active {
    background: var(--accent);
    color: var(--accent-text);
    font-weight: 700;
  }
  .exp-split {
    display: grid;
    grid-template-columns: 330px 1fr;
    gap: 20px;
    align-items: start;
  }
  .exp-rail {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .exp-rail-btn {
    text-align: left;
    padding: 14px 16px;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--bg-0);
    color: var(--text);
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .exp-rail-btn:hover { border-color: var(--border-hi); }
  .exp-rail-btn.active {
    border-color: var(--accent);
    background: rgba(255, 255, 255, 0.04);
    box-shadow: inset 3px 0 0 var(--accent);
  }
  .exp-rail-company { font-weight: 700; font-size: 0.88rem; }
  .exp-rail-role { font-size: 0.76rem; color: var(--muted); margin-top: 2px; }
  .exp-rail-period {
    font-family: var(--mono-font);
    font-size: 0.66rem;
    color: var(--accent);
    margin-top: 4px;
  }
  .exp-stage {
    border-radius: 20px;
    border: 1px solid var(--border-hi);
    background: var(--bg-0);
    padding: 28px;
  }
  .exp-stage-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 12px;
    padding-bottom: 18px;
    margin-bottom: 18px;
    border-bottom: 1px solid var(--border);
  }
  .exp-stage-period {
    font-family: var(--mono-font);
    font-size: 0.74rem;
    color: var(--accent);
    margin-bottom: 6px;
  }
  .exp-stage-title { font-size: 1.4rem; font-weight: 800; letter-spacing: -0.02em; }
  .exp-stage-company {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.9rem;
    color: var(--muted);
    margin-top: 4px;
  }
  .exp-impact-pill {
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid var(--accent-border);
    background: rgba(255, 255, 255, 0.03);
    color: var(--accent);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    font-weight: 600;
  }
  .exp-bullets { list-style: none; display: flex; flex-direction: column; gap: 11px; }
  .exp-bullets li {
    display: flex;
    gap: 10px;
    font-size: 0.9rem;
    color: var(--muted);
    line-height: 1.65;
  }
  .exp-bullets li::before {
    content: '→';
    color: var(--accent);
    font-family: var(--mono-font);
    flex-shrink: 0;
  }

  .exp-timeline-list { display: flex; flex-direction: column; gap: 18px; }

  /* ── Interactive Projects ── */
  .proj-interactive-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    gap: 20px;
  }
  .proj-card-modern {
    border-radius: 20px;
    border: 1px solid var(--border-hi);
    background: var(--bg-1);
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .proj-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }
  .proj-title-group { display: flex; align-items: center; gap: 12px; }
  .proj-badge-icon {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--surface-hi);
    border: 1px solid var(--accent-border);
    color: var(--accent);
  }
  .proj-name { font-size: 1.15rem; font-weight: 800; }
  .proj-sub { font-size: 0.78rem; color: var(--muted); }
  .proj-ext-btn, .proj-status-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 12px;
    border-radius: 8px;
    border: 1px solid var(--border-hi);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    color: var(--accent);
    text-decoration: none;
  }
  .proj-desc { font-size: 0.88rem; color: var(--muted); line-height: 1.6; }
  .proj-sandbox {
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--bg-0);
    padding: 14px;
  }
  .proj-sandbox-bar {
    display: flex;
    justify-content: space-between;
    font-family: var(--mono-font);
    font-size: 0.66rem;
    color: var(--accent);
    padding-bottom: 10px;
    margin-bottom: 10px;
    border-bottom: 1px solid var(--border);
  }
  .quiz-q { font-size: 0.84rem; font-weight: 600; margin-bottom: 10px; line-height: 1.45; }
  .quiz-opts { display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px; }
  .quiz-opt {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    text-align: left;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    font-size: 0.78rem;
    cursor: pointer;
  }
  .quiz-opt.correct { border-color: #10B981; background: rgba(16, 185, 129, 0.14); color: #34D399; }
  .quiz-opt.wrong { border-color: #EF4444; background: rgba(239, 68, 68, 0.14); color: #FCA5A5; }
  .quiz-next-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 7px;
    background: var(--accent);
    color: var(--accent-text);
    border: none;
    font-family: var(--mono-font);
    font-size: 0.72rem;
    font-weight: 700;
    cursor: pointer;
  }
  .quiz-result-score { font-weight: 700; margin-bottom: 10px; color: var(--accent); }
  .ml-profile-row { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .ml-profile-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 10px;
    border-radius: 7px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.7rem;
    cursor: pointer;
  }
  .ml-profile-btn.active {
    background: var(--accent);
    color: var(--accent-text);
    border-color: var(--accent);
    font-weight: 700;
  }
  .ml-telemetry-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 10px;
  }
  .ml-tele-cell {
    padding: 8px;
    border-radius: 8px;
    background: var(--surface);
    border: 1px solid var(--border);
  }
  .ml-tele-cell span { display: block; font-size: 0.64rem; color: var(--muted); font-family: var(--mono-font); }
  .ml-tele-cell strong { font-size: 0.78rem; color: var(--text); }
  .ml-prediction-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid var(--accent-border);
    background: rgba(255, 255, 255, 0.03);
  }
  .ml-pred-label { font-family: var(--mono-font); font-size: 0.64rem; color: var(--muted); }
  .ml-pred-val { font-size: 0.85rem; font-weight: 700; color: var(--accent); }
  .ml-pred-model { font-family: var(--mono-font); font-size: 0.68rem; color: var(--muted); }
  .proj-tech-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; }
  .proj-tech-pill {
    padding: 4px 10px;
    border-radius: 6px;
    background: var(--surface);
    border: 1px solid var(--border);
    font-family: var(--mono-font);
    font-size: 0.7rem;
    color: var(--muted);
  }

  /* ── GitHub Dashboard ── */
  .gh-card {
    border-radius: 20px;
    border: 1px solid var(--border-hi);
    background: var(--bg-1);
    overflow: hidden;
  }
  .gh-topbar {
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.025);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .gh-dots { display: flex; gap: 6px; }
  .gh-dots span { width: 11px; height: 11px; border-radius: 50%; display: block; }
  .gh-topbar-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--mono-font);
    font-size: 0.74rem;
    color: var(--muted);
  }
  .gh-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: var(--mono-font);
    font-size: 0.74rem;
    color: var(--accent);
    text-decoration: none;
  }
  .gh-body { padding: 24px; }
  .gh-loading { font-family: var(--mono-font); font-size: 0.82rem; color: var(--muted); text-align: center; padding: 20px 0; }
  .gh-loading a { color: var(--accent); }
  .gh-stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
  .gh-stat-chip {
    padding: 16px;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--bg-0);
    text-align: center;
  }
  .gh-stat-val { font-size: 1.55rem; font-weight: 800; color: var(--accent); }
  .gh-stat-lbl { font-family: var(--mono-font); font-size: 0.7rem; color: var(--muted); margin-top: 3px; }
  .gh-langs-title { font-family: var(--mono-font); font-size: 0.7rem; color: var(--muted); text-transform: uppercase; margin-bottom: 10px; }
  .gh-lang-bar-wrap { display: flex; height: 8px; border-radius: 999px; overflow: hidden; gap: 2px; margin-bottom: 12px; }
  .gh-lang-segment { height: 100%; border-radius: 999px; }
  .gh-lang-list { display: flex; flex-wrap: wrap; gap: 8px; }
  .gh-lang-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 11px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--bg-0);
    font-size: 0.74rem;
    color: var(--text);
  }
  .gh-lang-dot { width: 8px; height: 8px; border-radius: 50%; }
  .gh-lang-pct { color: var(--muted); font-family: var(--mono-font); font-size: 0.68rem; }
  .gh-contrib-wrap { border-top: 1px solid var(--border); padding: 20px 24px; overflow-x: auto; }
  .gh-contrib-grid-wrap { position: relative; min-width: 780px; }
  .gh-contrib-months { position: relative; height: 18px; margin-left: 34px; margin-bottom: 4px; }
  .gh-contrib-month { position: absolute; font-family: var(--mono-font); font-size: 0.66rem; color: var(--muted); }
  .gh-contrib-canvas-row { display: flex; gap: 8px; align-items: flex-start; }
  .gh-contrib-days { display: flex; flex-direction: column; justify-content: space-between; height: 108px; font-family: var(--mono-font); font-size: 0.66rem; color: var(--muted); }
  .gh-contrib-bottom-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
  }
  .gh-contrib-hover-readout { font-family: var(--mono-font); font-size: 0.7rem; color: var(--accent); }
  .gh-contrib-legend { display: flex; align-items: center; gap: 4px; }
  .gh-contrib-legend-label { font-family: var(--mono-font); font-size: 0.66rem; color: var(--muted); margin: 0 4px; }
  .gh-contrib-legend-cell { width: 11px; height: 11px; border-radius: 2px; }
  .gh-footer { padding: 12px 24px; border-top: 1px solid var(--border); font-size: 0.76rem; color: var(--faint); }

  /* ── Education & Achievements ── */
  .dual-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 18px;
  }
  .info-card {
    padding: 26px;
    border-radius: 20px;
    border: 1px solid var(--border-hi);
    background: var(--bg-1);
  }
  .info-card-kicker {
    font-family: var(--mono-font);
    font-size: 0.7rem;
    color: var(--accent);
    margin-bottom: 10px;
  }
  .info-card-title { font-size: 1.15rem; font-weight: 800; margin-bottom: 6px; line-height: 1.35; }
  .info-card-sub { font-size: 0.88rem; color: var(--muted); margin-bottom: 10px; }
  .info-card-badge {
    display: inline-block;
    padding: 5px 12px;
    border-radius: 999px;
    border: 1px solid var(--accent-border);
    color: var(--accent);
    font-family: var(--mono-font);
    font-size: 0.74rem;
    font-weight: 600;
  }
  .ach-ul { list-style: none; display: flex; flex-direction: column; gap: 11px; margin-top: 12px; }
  .ach-ul li { display: flex; gap: 10px; font-size: 0.88rem; color: var(--muted); line-height: 1.55; }
  .ach-ul li::before { content: '◆'; color: var(--accent); font-size: 0.65rem; margin-top: 4px; flex-shrink: 0; }
  .ach-ul a { color: var(--accent); text-decoration: underline; }

  /* ── Interactive CLI Contact ── */
  .cli-card {
    border-radius: 18px;
    border: 1px solid var(--border-hi);
    background: #0A0B10;
    overflow: hidden;
    box-shadow: 0 28px 80px rgba(0, 0, 0, 0.55);
  }
  .cli-topbar {
    padding: 12px 16px;
    border-bottom: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.03);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .cli-dots { display: flex; gap: 6px; }
  .cli-dots span { width: 11px; height: 11px; border-radius: 50%; display: block; }
  .cli-title {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--mono-font);
    font-size: 0.72rem;
    color: var(--muted);
  }
  .cli-copy-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 10px;
    border-radius: 7px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--accent);
    font-family: var(--mono-font);
    font-size: 0.7rem;
    cursor: pointer;
  }
  .cli-body {
    padding: 18px;
    max-height: 240px;
    overflow-y: auto;
    font-family: var(--mono-font);
    font-size: 0.8rem;
    line-height: 1.7;
  }
  .cli-line { white-space: pre-wrap; word-break: break-word; }
  .cli-cmd { color: var(--text); font-weight: 600; margin-top: 4px; }
  .cli-out { color: #CBD5E1; }
  .cli-hint { color: var(--muted); font-style: italic; }
  .cli-err { color: #F87171; }
  .cli-prompt { color: var(--accent); }
  .cli-quick-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 10px 18px;
    border-top: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.015);
  }
  .cli-chip {
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.7rem;
    cursor: pointer;
  }
  .cli-chip:hover { color: var(--accent); border-color: var(--accent-border); }
  .cli-input-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 18px;
    border-top: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.02);
  }
  .cli-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text);
    font-family: var(--mono-font);
    font-size: 0.82rem;
  }
  .cli-send-btn {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    border: none;
    background: var(--accent);
    color: var(--accent-text);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  /* ── Command Palette Modal ── */
  .cmd-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1500;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 10vh 16px 16px;
  }
  .cmd-modal {
    width: 100%;
    max-width: 580px;
    border-radius: 18px;
    border: 1px solid var(--border-hi);
    background: #0E1017;
    box-shadow: 0 32px 90px rgba(0, 0, 0, 0.75);
    overflow: hidden;
  }
  .cmd-input-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border);
  }
  .cmd-search-icon { color: var(--accent); }
  .cmd-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text);
    font-size: 0.92rem;
  }
  .cmd-esc-btn {
    width: 28px;
    height: 28px;
    border-radius: 7px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .cmd-list { max-height: 360px; overflow-y: auto; padding: 8px; }
  .cmd-empty { padding: 28px; text-align: center; color: var(--muted); font-size: 0.85rem; }
  .cmd-item {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 10px;
    border: none;
    background: transparent;
    color: var(--text);
    font-size: 0.84rem;
    cursor: pointer;
    text-align: left;
  }
  .cmd-item:hover { background: var(--surface-hi); }
  .cmd-item-left { display: flex; align-items: center; gap: 10px; }
  .cmd-swatch { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
  .cmd-item-group {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--mono-font);
    font-size: 0.68rem;
    color: var(--muted);
  }
  .cmd-footer {
    display: flex;
    justify-content: space-between;
    padding: 10px 16px;
    border-top: 1px solid var(--border);
    font-family: var(--mono-font);
    font-size: 0.68rem;
    color: var(--faint);
  }

  /* ── Recruiter Role-Fit Modal ── */
  .fit-modal {
    width: 100%;
    max-width: 720px;
    border-radius: 20px;
    border: 1px solid var(--border-hi);
    background: #0D0F15;
    box-shadow: 0 36px 100px rgba(0, 0, 0, 0.8);
    padding: 22px;
    max-height: 86vh;
    overflow-y: auto;
  }
  .fit-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 16px;
  }
  .fit-title-wrap { display: flex; align-items: flex-start; gap: 10px; }
  .fit-title-wrap h3 { font-size: 1.05rem; font-weight: 800; margin-bottom: 2px; }
  .fit-title-wrap p { font-size: 0.78rem; color: var(--muted); }
  .fit-presets { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
  .fit-preset-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.72rem;
    cursor: pointer;
    transition: all 0.2s;
  }
  .fit-preset-btn.active {
    background: var(--accent);
    color: var(--accent-text);
    border-color: var(--accent);
    font-weight: 700;
  }
  .fit-textarea {
    width: 100%;
    border-radius: 12px;
    border: 1px solid var(--border-hi);
    background: var(--bg-0);
    color: var(--text);
    padding: 12px 14px;
    font-family: var(--mono-font);
    font-size: 0.78rem;
    line-height: 1.55;
    resize: vertical;
    outline: none;
    margin-bottom: 16px;
  }
  .fit-textarea:focus { border-color: var(--accent); }
  .fit-results-grid {
    display: grid;
    grid-template-columns: 210px 1fr;
    gap: 16px;
  }
  .fit-score-card {
    border-radius: 14px;
    border: 1px solid var(--accent-border);
    background: var(--bg-0);
    padding: 18px 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;
  }
  .fit-score-ring {
    width: 82px;
    height: 82px;
    border-radius: 50%;
    border: 3px solid var(--accent);
    box-shadow: 0 0 24px var(--accent-glow);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    font-weight: 900;
    color: var(--accent);
  }
  .fit-score-label { font-weight: 700; font-size: 0.9rem; }
  .fit-score-sub { font-size: 0.74rem; color: var(--muted); line-height: 1.45; }
  .fit-copy-btn {
    margin-top: 6px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: 8px;
    background: var(--accent);
    color: var(--accent-text);
    border: none;
    font-family: var(--mono-font);
    font-size: 0.7rem;
    font-weight: 700;
    cursor: pointer;
  }
  .fit-proof-list {
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--bg-0);
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .fit-proof-head {
    font-family: var(--mono-font);
    font-size: 0.66rem;
    color: var(--accent);
    letter-spacing: 0.08em;
  }
  .fit-proof-item { display: flex; gap: 9px; align-items: flex-start; }
  .fit-proof-item strong { display: block; font-size: 0.82rem; margin-bottom: 2px; }
  .fit-proof-item p { font-size: 0.75rem; color: var(--muted); line-height: 1.45; }
  .fit-proof-empty { font-size: 0.8rem; color: var(--muted); padding: 12px 0; }
  @media (max-width: 640px) {
    .fit-results-grid { grid-template-columns: 1fr; }
  }

  /* ── Floating Bottom Studio Dock ── */
  .studio-dock {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 450;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 14px;
    border-radius: 999px;
    background: rgba(13, 15, 20, 0.88);
    backdrop-filter: blur(20px);
    border: 1px solid var(--border-hi);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
  }
  .dock-themes { display: flex; align-items: center; gap: 6px; }
  .dock-swatch {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 2px solid transparent;
    cursor: pointer;
    transition: transform 0.2s ease;
  }
  .dock-swatch:hover { transform: scale(1.2); }
  .dock-swatch.active { border-color: #fff; transform: scale(1.15); }
  .dock-divider { width: 1px; height: 18px; background: var(--border-hi); }
  .dock-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    border-radius: 999px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-family: var(--mono-font);
    font-size: 0.7rem;
    cursor: pointer;
  }
  .dock-btn:hover { color: var(--text); background: var(--surface-hi); }
  .dock-canvas-popover {
    position: absolute;
    bottom: 54px;
    right: 0;
    width: 215px;
    padding: 8px;
    border-radius: 14px;
    border: 1px solid var(--border-hi);
    background: rgba(13, 15, 20, 0.96);
    backdrop-filter: blur(20px);
    display: grid;
    gap: 4px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65);
  }
  .dock-canvas-opt {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: 8px;
    border: none;
    background: transparent;
    color: var(--muted);
    font-size: 0.78rem;
    cursor: pointer;
    text-align: left;
  }
  .dock-canvas-opt:hover { background: var(--surface-hi); color: var(--text); }
  .dock-canvas-opt.active { color: var(--accent); background: rgba(255, 255, 255, 0.06); font-weight: 700; }

  .toast-pill {
    position: fixed;
    top: 76px;
    right: 24px;
    z-index: 1600;
    padding: 10px 16px;
    border-radius: 12px;
    background: var(--accent);
    color: var(--accent-text);
    font-family: var(--mono-font);
    font-size: 0.76rem;
    font-weight: 700;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
  }

  .footer-bar {
    position: relative;
    z-index: 2;
    padding: 32px 24px 92px;
    border-top: 1px solid var(--border);
    text-align: center;
    font-size: 0.8rem;
    color: var(--faint);
  }
  .footer-bar span { color: var(--accent); }

  /* ── Responsive ── */
  @media (max-width: 960px) {
    .hero-grid { grid-template-columns: 1fr; }
    .arch-stage { grid-template-columns: 1fr; }
    .exp-split { grid-template-columns: 1fr; }
    .nav-center, .nav-clock, .nav-resume-btn { display: none; }
    .mobile-toggle { display: inline-flex; }
  }
  @media (max-width: 640px) {
    .top-nav { padding: 12px 16px; }
    .hero-wrap { padding: 94px 16px 48px; }
    .section-shell { padding: 64px 16px; }
    .lens-metrics { grid-template-columns: 1fr; }
    .gh-stats-row { grid-template-columns: repeat(2, 1fr); }
    .proj-interactive-grid { grid-template-columns: 1fr; }
    .studio-dock { bottom: 12px; padding: 6px 10px; gap: 6px; max-width: calc(100vw - 24px); }
    .cmd-trigger-btn span { display: none; }
  }
`;

/* ─── Main Portfolio ─────────────────────────────────────────────────────── */
const Portfolio = () => {
  const [themeId, setThemeId] = useState('lime');
  const [canvasId, setCanvasId] = useState('constellation');
  const [canvasMenuOpen, setCanvasMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('about');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [roleFitOpen, setRoleFitOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toast, setToast] = useState('');
  const spotlightRef = useRef(null);

  // Interactive Hero state
  const [heroLens, setHeroLens] = useState('frontend');
  const [deckMode, setDeckMode] = useState('photo'); // 'photo' | 'globe'

  // Interactive Skills filter
  const [skillFilter, setSkillFilter] = useState('all');

  // Interactive Experience Explorer
  const [expView, setExpView] = useState('explorer'); // 'explorer' | 'timeline'
  const [selectedExpId, setSelectedExpId] = useState('smts');

  const theme = useMemo(
    () => STUDIO_THEMES.find((t) => t.id === themeId) || STUDIO_THEMES[0],
    [themeId]
  );

  const CurrentCanvas = useMemo(() => {
    const found = CANVAS_THEMES.find((c) => c.id === canvasId);
    return found ? found.Component : ConstellationCanvas;
  }, [canvasId]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText('ashishumrey009@gmail.com');
    playSuccess(soundEnabled);
    showToast('Copied ashishumrey009@gmail.com');
  }, [showToast, soundEnabled]);

  const copyPhone = useCallback(() => {
    navigator.clipboard?.writeText('+91 8435389995');
    playSuccess(soundEnabled);
    showToast('Copied +91 8435389995');
  }, [showToast, soundEnabled]);

  // Pointer spotlight tracking
  useEffect(() => {
    const onMove = (e) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, ${theme.glow} 0%, transparent 70%)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [theme.glow]);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Scroll tracking + active section observer
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 24);
      setScrollPct(docH > 0 ? (y / docH) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { threshold: 0.25 }
    );
    ['about', 'skills', 'experience', 'projects', 'github', 'education', 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  }, []);

  const activeLensData = HERO_LENSES.find((l) => l.id === heroLens) || HERO_LENSES[0];
  const filteredSkills = SKILLS_DATA.filter((s) => skillFilter === 'all' || s.cat === skillFilter);
  const selectedExp = EXPERIENCES.find((e) => e.id === selectedExpId) || EXPERIENCES[0];

  const navItems = [
    { id: 'about', label: 'Studio' },
    { id: 'skills', label: 'Lab' },
    { id: 'experience', label: 'Journey' },
    { id: 'projects', label: 'Demos' },
    { id: 'github', label: 'GitHub' },
    { id: 'contact', label: 'CLI' },
  ];

  const marqueeItems = [
    'Senior Member of Technical Staff @ Athenahealth',
    'Scrum Master',
    'React Micro-Frontends',
    'Java Spring Boot',
    '50K Healthcare Tasks / Day',
    'MNNIT Allahabad (M.Tech)',
    'GATE ×3 Qualified',
    'Zero-BFF Cloud Architecture',
    'Claude Code',
    'OpenAI Codex',
    'OpenSpec',
    'AI Agent Skills',
  ];

  return (
    <div
      className="studio-root"
      style={{
        '--accent': theme.accent,
        '--accent-2': theme.accent2,
        '--accent-text': theme.accentText,
        '--accent-glow': theme.glow,
        '--accent-border': theme.border,
      }}
    >
      <style>{STYLES}</style>

      {/* Architectural Grid + Subtle Interactive Canvas Engine */}
      <div className="studio-grid-bg" />
      <div ref={spotlightRef} className="studio-spotlight" />
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, opacity: 0.14, pointerEvents: 'none' }}>
        <CurrentCanvas />
      </div>

      {/* Scroll Progress */}
      <div className="studio-progress" style={{ width: `${scrollPct}%` }} />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="toast-pill"
          >
            ✓ {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Command Palette & Role-Fit Analyzer */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={scrollTo}
        themes={STUDIO_THEMES}
        activeThemeId={themeId}
        onSelectTheme={(id) => {
          playSwitch(soundEnabled);
          setThemeId(id);
        }}
        onCopyEmail={copyEmail}
        onCopyPhone={copyPhone}
        onOpenRoleFit={() => {
          playSwitch(soundEnabled);
          setRoleFitOpen(true);
        }}
      />
      <RoleFitMatcher open={roleFitOpen} onClose={() => setRoleFitOpen(false)} />

      {/* Top Navigation */}
      <nav className={`top-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-brand">
          <div className="nav-monogram">
            <span className="nav-monogram-dot" />
            <span>AU.</span>
          </div>
          <div className="nav-clock">
            <LiveISTClock />
          </div>
        </div>

        <div className="nav-center">
          {navItems.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => scrollTo(n.id)}
              className={`nav-pill${activeSection === n.id ? ' active' : ''}`}
            >
              {n.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="cmd-trigger-btn"
            title="Open Command Palette (Cmd+K)"
          >
            <Command size={13} />
            <span>⌘K</span>
          </button>
          <a
            href={`${process.env.PUBLIC_URL}/Ashish_Umrey_Senior_Engineer.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
          >
            <FileText size={14} />
            <span>Resume</span>
          </a>
          <a href="mailto:ashishumrey009@gmail.com" className="nav-hire-btn">
            <Mail size={14} />
            <span>Hire Me</span>
          </a>
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-drawer">
          {navItems.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => scrollTo(n.id)}
              className={activeSection === n.id ? 'active' : ''}
            >
              {n.label}
            </button>
          ))}
        </div>
      )}

      {/* ══ HERO: ASYMMETRIC SPATIAL COMMAND CENTER ══ */}
      <section id="about" className="hero-wrap">
        <div className="hero-grid">
          {/* Left Column */}
          <div>
            <div className="hero-eyebrow">
              <span className="hero-pulse" />
              <span>Senior Software Engineer · Athenahealth · Available</span>
            </div>

            <h1 className="hero-h1">
              <ScrambleName text="ASHISH UMREY" />
            </h1>

            <p className="hero-serif-sub">
              Engineering <strong>resilient</strong> healthcare systems &amp; <strong>tactile</strong> interfaces.
            </p>

            {/* Interactive Role Lens Switcher */}
            <div className="lens-tabs" role="tablist" aria-label="Focus Lens">
              {HERO_LENSES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  aria-selected={heroLens === l.id}
                  onClick={() => {
                    playTick(soundEnabled);
                    setHeroLens(l.id);
                  }}
                  className={`lens-tab${heroLens === l.id ? ' active' : ''}`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeLensData.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="lens-card"
              >
                <p className="lens-headline">{activeLensData.headline}</p>
                <div className="lens-metrics">
                  {activeLensData.metrics.map((m) => (
                    <div key={m.lbl} className="lens-metric-cell">
                      <div className="lens-metric-val">{m.val}</div>
                      <div className="lens-metric-lbl">{m.lbl}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="hero-cta-group">
              <Magnet magnetStrength={0.35}>
                <a href="mailto:ashishumrey009@gmail.com" className="btn-accent">
                  <Mail size={15} />
                  <span>Get In Touch</span>
                </a>
              </Magnet>
              <button type="button" onClick={copyEmail} className="btn-outline">
                <Copy size={14} />
                <span>Copy Email</span>
              </button>
              <a
                href={`${process.env.PUBLIC_URL}/Ashish_Umrey_Senior_Engineer.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <FileText size={14} />
                <span>Resume PDF</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  playSwitch(soundEnabled);
                  setRoleFitOpen(true);
                }}
                className="btn-outline"
              >
                <Sparkles size={14} style={{ color: 'var(--accent)' }} />
                <span>Role-Fit AI</span>
              </button>
            </div>

            <div className="hero-social-strip">
              <a href="https://www.linkedin.com/in/ashishumrey/" target="_blank" rel="noopener noreferrer" className="social-chip">
                <Linkedin size={14} /> LinkedIn
              </a>
              <a href="https://github.com/ashishumrey009" target="_blank" rel="noopener noreferrer" className="social-chip">
                <Github size={14} /> GitHub
              </a>
              <a href="https://leetcode.com/u/ashishumrey009/" target="_blank" rel="noopener noreferrer" className="social-chip">
                <Target size={14} /> LeetCode
              </a>
              <button type="button" onClick={() => setCmdOpen(true)} className="social-chip" style={{ cursor: 'pointer' }}>
                <Command size={13} /> Press ⌘K
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Spatial Deck (3D Portrait vs 3D Career Globe vs 3D WebGL Core) */}
          <div className="spatial-deck">
            <div className="deck-topbar">
              <div className="deck-mode-switch">
                <button
                  type="button"
                  onClick={() => {
                    playTick(soundEnabled);
                    setDeckMode('photo');
                  }}
                  className={`deck-mode-btn${deckMode === 'photo' ? ' active' : ''}`}
                >
                  3D Portrait
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTick(soundEnabled);
                    setDeckMode('globe');
                  }}
                  className={`deck-mode-btn${deckMode === 'globe' ? ' active' : ''}`}
                >
                  3D Globe
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTick(soundEnabled);
                    setDeckMode('core');
                  }}
                  className={`deck-mode-btn${deckMode === 'core' ? ' active' : ''}`}
                >
                  3D Core
                </button>
              </div>
              <span className="deck-coords">13.08°N · 80.27°E</span>
            </div>

            <div className="deck-stage">
              <AnimatePresence mode="wait">
                {deckMode === 'photo' && (
                  <motion.div
                    key="photo"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
                  >
                    <InteractiveHeroPhoto
                      photoSrc={`${process.env.PUBLIC_URL}/ashish-pic.jpeg`}
                      name="Ashish Umrey"
                      accentHex={theme.accent}
                      accent2Hex={theme.accent2}
                    />
                  </motion.div>
                )}
                {deckMode === 'globe' && (
                  <motion.div
                    key="globe"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    style={{ width: '100%' }}
                  >
                    <CareerGlobe accentRgb={theme.accentRgb} accentHex={theme.accent} />
                  </motion.div>
                )}
                {deckMode === 'core' && (
                  <motion.div
                    key="core"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    style={{ width: '100%' }}
                  >
                    <InteractiveCore3D accentHex={theme.accent} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
          <button
            type="button"
            onClick={() => scrollTo('skills')}
            className="btn-outline"
            style={{ borderRadius: 999, padding: '8px 18px', fontSize: '0.74rem' }}
          >
            <ChevronDown size={14} /> Explore Interactive Lab
          </button>
        </div>
      </section>

      {/* ══ MARQUEE TICKER ══ */}
      <div className="ticker-bar">
        <div className="ticker-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ══ INTERACTIVE ARCHITECTURE LAB & SKILLS MATRIX ══ */}
      <section id="skills" className="section-shell">
        <div className="section-inner">
          <div className="sec-kicker">
            <span className="sec-kicker-line" />
            <span>01 / Interactive Systems Lab</span>
          </div>
          <h2 className="sec-heading">
            Production architecture<br />you can <em>actually inspect.</em>
          </h2>
          <p className="sec-lead">
            Click through real systems shipped at Athenahealth — toggle legacy vs. shipped state, inspect dynamic payer configs, and trace request hops.
          </p>

          <ArchitectureLab />

          {/* Interactive Filterable Skills Matrix */}
          <div className="skills-header-bar">
            <div className="sec-kicker" style={{ marginBottom: 0 }}>
              <SlidersHorizontal size={13} />
              <span>Filterable Tech Stack ({filteredSkills.length})</span>
            </div>
            <div className="skills-filter-row">
              {[
                { id: 'all', label: 'All' },
                { id: 'ai', label: 'AI & Agentic' },
                { id: 'frontend', label: 'Frontend' },
                { id: 'backend', label: 'Backend & APIs' },
                { id: 'cloud', label: 'Cloud & Ops' },
                { id: 'core', label: 'Agile & CS' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSkillFilter(cat.id)}
                  className={`skills-filter-btn${skillFilter === cat.id ? ' active' : ''}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="skills-matrix">
            <AnimatePresence>
              {filteredSkills.map((s) => (
                <motion.div
                  layout
                  key={s.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="skill-card"
                >
                  <div className="skill-card-top">
                    <span className="skill-card-name">{s.name}</span>
                    <span className="skill-card-lvl">{s.level}</span>
                  </div>
                  <p className="skill-card-note">{s.note}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ══ INTERACTIVE CAREER EXPLORER & QUEST ROADMAP ══ */}
      <section id="experience" className="section-shell alt">
        <div className="section-inner">
          <div className="exp-top-controls">
            <div>
              <div className="sec-kicker">
                <span className="sec-kicker-line" />
                <span>02 / Career Explorer</span>
              </div>
              <h2 className="sec-heading">
                Where I've built,<br /><em>shipped, and leveled up.</em>
              </h2>
            </div>
            <div className="exp-view-switch">
              <button
                type="button"
                onClick={() => setExpView('explorer')}
                className={expView === 'explorer' ? 'active' : ''}
              >
                Split Inspector
              </button>
              <button
                type="button"
                onClick={() => setExpView('timeline')}
                className={expView === 'timeline' ? 'active' : ''}
              >
                Full Timeline
              </button>
            </div>
          </div>

          {expView === 'explorer' ? (
            <div className="exp-split">
              <div
                className="exp-rail"
                onKeyDown={(e) => {
                  const idx = EXPERIENCES.findIndex((x) => x.id === selectedExpId);
                  if (e.key === 'ArrowDown' && idx < EXPERIENCES.length - 1) {
                    e.preventDefault();
                    playTick(soundEnabled);
                    setSelectedExpId(EXPERIENCES[idx + 1].id);
                  } else if (e.key === 'ArrowUp' && idx > 0) {
                    e.preventDefault();
                    playTick(soundEnabled);
                    setSelectedExpId(EXPERIENCES[idx - 1].id);
                  }
                }}
              >
                {EXPERIENCES.map((exp) => {
                  const isActive = exp.id === selectedExpId;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => {
                        playTick(soundEnabled);
                        setSelectedExpId(exp.id);
                      }}
                      className={`exp-rail-btn${isActive ? ' active' : ''}`}
                    >
                      <div>
                        <div className="exp-rail-company">{exp.company}</div>
                        <div className="exp-rail-role">{exp.title}</div>
                        <div className="exp-rail-period">{exp.period}</div>
                      </div>
                      <ChevronRight size={15} style={{ color: isActive ? 'var(--accent)' : 'var(--faint)' }} />
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedExp.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="exp-stage"
                >
                  {selectedExp.milestone ? (
                    <QuestRoadmap />
                  ) : (
                    <>
                      <div className="exp-stage-head">
                        <div>
                          <div className="exp-stage-period">{selectedExp.period}</div>
                          <h3 className="exp-stage-title">{selectedExp.title}</h3>
                          <div className="exp-stage-company">
                            <span>{selectedExp.company}</span>
                            <span>·</span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                              <MapPin size={12} /> {selectedExp.location}
                            </span>
                          </div>
                        </div>
                        <div className="exp-impact-pill">{selectedExp.impact}</div>
                      </div>
                      <ul className="exp-bullets">
                        {selectedExp.desc.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <div className="exp-timeline-list">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="exp-stage">
                  {exp.milestone ? (
                    <QuestRoadmap />
                  ) : (
                    <>
                      <div className="exp-stage-head">
                        <div>
                          <div className="exp-stage-period">{exp.period}</div>
                          <h3 className="exp-stage-title">{exp.title}</h3>
                          <div className="exp-stage-company">
                            <span>{exp.company}</span>
                            <span>·</span>
                            <span>{exp.location}</span>
                          </div>
                        </div>
                        <div className="exp-impact-pill">{exp.impact}</div>
                      </div>
                      <ul className="exp-bullets">
                        {exp.desc.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══ INTERACTIVE PROJECT DEMOS ══ */}
      <section id="projects" className="section-shell">
        <div className="section-inner">
          <div className="sec-kicker">
            <span className="sec-kicker-line" />
            <span>03 / Interactive Project Sandboxes</span>
          </div>
          <h2 className="sec-heading">
            Don't just read cards —<br /><em>test-drive</em> the builds.
          </h2>
          <p className="sec-lead">
            Play through a live quiz simulation in Pdhantu Classes or classify packet flows in the M.Tech ML Network Traffic Classifier.
          </p>

          <InteractiveProjects />
        </div>
      </section>

      {/* ══ LIVE GITHUB TELEMETRY ══ */}
      <section id="github" className="section-shell alt">
        <div className="section-inner">
          <div className="sec-kicker">
            <span className="sec-kicker-line" />
            <span>04 / Open Source &amp; GitHub</span>
          </div>
          <h2 className="sec-heading">
            Live repository <em>telemetry.</em>
          </h2>
          <GitHubStatsCard />
        </div>
      </section>

      {/* ══ EDUCATION & ACHIEVEMENTS ══ */}
      <section id="education" className="section-shell">
        <div className="section-inner">
          <div className="sec-kicker">
            <span className="sec-kicker-line" />
            <span>05 / Foundation &amp; Recognition</span>
          </div>
          <h2 className="sec-heading">
            Academic roots &amp; <em>milestones.</em>
          </h2>

          <div className="dual-grid" style={{ marginBottom: 20 }}>
            <TiltCard className="info-card">
              <div className="info-card-kicker">POSTGRADUATE · MNNIT ALLAHABAD (NIT)</div>
              <div className="info-card-title">Master of Technology — Software Engineering</div>
              <div className="info-card-sub">
                Motilal Nehru National Institute of Technology · Allahabad, U.P.
              </div>
              <span className="info-card-badge">
                CPI: <CountUp from={0} to={8.2} duration={1.8} decimals={1} suffix=" / 10" />
              </span>
            </TiltCard>

            <TiltCard className="info-card">
              <div className="info-card-kicker">UNDERGRADUATE · BIT DURG</div>
              <div className="info-card-title">Bachelor of Technology — Computer Science &amp; Engineering</div>
              <div className="info-card-sub">Bhilai Institute of Technology · Durg, C.G.</div>
              <span className="info-card-badge">
                CGPA: <CountUp from={0} to={7.92} duration={1.8} decimals={2} suffix=" / 10" />
              </span>
            </TiltCard>
          </div>

          <div className="dual-grid">
            <div className="info-card">
              <div className="info-card-kicker">COMPETITIVE &amp; ENGINEERING</div>
              <div className="info-card-title">Professional Highlights</div>
              <ul className="ach-ul">
                <li>
                  <span>
                    Passed CGPSC exam for Lecturer position (2015–16) &amp; reached final interview (waiting list).{' '}
                    <a href="https://psc.cg.gov.in/pdf/RESULT/SL_LE2015.pdf" target="_blank" rel="noopener noreferrer">
                      Official List
                    </a>
                  </span>
                </li>
                <li>GATE Qualified: 2015, 2016, 2017 — strong CS algorithms &amp; theory foundation</li>
                <li>Serving as Scrum Master since November 2024</li>
                <li>
                  <span>
                    Active on LeetCode — practising DSA.{' '}
                    <a href="https://leetcode.com/u/ashishumrey009/" target="_blank" rel="noopener noreferrer">
                      View Profile →
                    </a>
                  </span>
                </li>
              </ul>
            </div>

            <div className="info-card">
              <div className="info-card-kicker">ACADEMIC MENTORSHIP</div>
              <div className="info-card-title">Leadership &amp; Teaching</div>
              <ul className="ach-ul">
                <li>Teaching Assistant / Lab Assistant at MNNIT Allahabad</li>
                <li>Thesis: Network Traffic Classification Techniques using ML</li>
                <li>Mentor: Dr. Anil Kumar Singh (HOD CSE Dept., MNNIT Allahabad)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ INTERACTIVE CLI CONTACT ══ */}
      <section id="contact" className="section-shell alt">
        <div className="section-inner" style={{ maxWidth: 820 }}>
          <div className="sec-kicker">
            <span className="sec-kicker-line" />
            <span>06 / Interactive Terminal</span>
          </div>
          <h2 className="sec-heading">
            Let's build something <em>remarkable.</em>
          </h2>
          <p className="sec-lead">
            Query my profile directly via the interactive terminal below, or use one-click actions to connect.
          </p>

          <InteractiveTerminal onCopyEmail={copyEmail} />

          <div className="hero-cta-group" style={{ marginTop: 24, justifyContent: 'center' }}>
            <a href="mailto:ashishumrey009@gmail.com" className="btn-accent">
              <Mail size={15} /> Send Email
            </a>
            <a
              href="https://www.linkedin.com/in/ashishumrey/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Linkedin size={15} /> Connect on LinkedIn
            </a>
            <button type="button" onClick={copyPhone} className="btn-outline">
              <Phone size={14} /> +91 8435389995
            </button>
          </div>
        </div>
      </section>

      <footer className="footer-bar">
        © 2026 <span>Ashish Umrey</span> · Spatial Interactive Studio · Press <span>⌘K</span> anywhere
      </footer>

      {/* ══ FLOATING BOTTOM STUDIO DOCK ══ */}
      <div className="studio-dock">
        <div className="dock-themes" title="Switch Studio Palette">
          {STUDIO_THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                playSwitch(soundEnabled);
                setThemeId(t.id);
              }}
              className={`dock-swatch${themeId === t.id ? ' active' : ''}`}
              style={{ background: t.accent }}
              aria-label={`Theme ${t.label}`}
              title={t.label}
            />
          ))}
        </div>

        <span className="dock-divider" />

        <button
          type="button"
          onClick={() => {
            playSwitch(soundEnabled);
            setCmdOpen(true);
          }}
          className="dock-btn"
        >
          <Command size={12} />
          <span>⌘K</span>
        </button>

        <button
          type="button"
          onClick={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            if (next) playSuccess(true);
          }}
          className="dock-btn"
          title={soundEnabled ? 'Mute tactile UI sounds' : 'Enable tactile UI sounds'}
        >
          {soundEnabled ? <Volume2 size={12} style={{ color: 'var(--accent)' }} /> : <VolumeX size={12} />}
          <span>{soundEnabled ? 'SFX' : 'Muted'}</span>
        </button>

        <div style={{ position: 'relative' }}>
          {canvasMenuOpen && (
            <div className="dock-canvas-popover">
              {CANVAS_THEMES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCanvasId(c.id);
                    setCanvasMenuOpen(false);
                  }}
                  className={`dock-canvas-opt${canvasId === c.id ? ' active' : ''}`}
                >
                  <span>{c.icon}</span>
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => setCanvasMenuOpen((o) => !o)}
            className="dock-btn"
            title="Switch Background Canvas"
          >
            <Palette size={12} />
            <span>{CANVAS_THEMES.find((c) => c.id === canvasId)?.label}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
