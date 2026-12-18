import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, X, Briefcase, Copy, Check } from 'lucide-react';

const PROFILE_SKILLS = [
  { key: 'react', label: 'React / Micro-Frontends', proof: 'Owned AuthOps Z-pattern UI & lightweight micro-frontend shell (+27% productivity).' },
  { key: 'javascript', label: 'JavaScript (ES6+)', proof: '5+ yrs building high-throughput healthcare browser workflows (50K tasks/day).' },
  { key: 'redux', label: 'Redux / State Architecture', proof: 'Config-driven dynamic UI enrichment without duplicated payer code.' },
  { key: 'java', label: 'Java / Spring Boot', proof: 'Designed scalable REST error-handling contracts & microservices at Athenahealth.' },
  { key: 'rest', label: 'REST APIs & Integrations', proof: 'Eliminated BFF hop via direct authenticated browser API calls.' },
  { key: 'aws', label: 'AWS / Cloud Cost Opt', proof: 'Cut AWS EC2 infrastructure costs by ~20% via micro-frontend migration.' },
  { key: 'scrum', label: 'Scrum Master / Agile', proof: 'Serving as Scrum Master since Nov 2024; sprint planning, demos & retrospectives.' },
  { key: 'testing', label: 'Automation & Reliability', proof: 'Reduced manual regression by ~90% and production incidents by ~30%.' },
  { key: 'dsa', label: 'DSA / Algorithms', proof: '3× GATE Qualified (2015–17), M.Tech CSE (MNNIT Allahabad), active on LeetCode.' },
  { key: 'healthcare', label: 'Healthcare Domain', proof: '5+ yrs across Athenahealth & Oracle Cerner prior-authorization platforms.' },
  { key: 'ai', label: 'Claude Code · Codex · OpenSpec · AI Skills', proof: 'Spec-driven & agentic AI development using Claude Code, OpenAI Codex, OpenSpec & custom AI Skills.' },
];

const PRESETS = [
  {
    id: 'fe',
    label: 'Senior Frontend (React)',
    jd: 'Looking for a Senior Frontend Engineer strong in React, JavaScript, Redux, REST APIs, micro-frontends, performance optimization, and automated testing. Healthcare or high-volume enterprise UI experience is a plus.',
  },
  {
    id: 'fs',
    label: 'Full-Stack (React + Spring Boot)',
    jd: 'Hiring a Full-Stack Senior Engineer with React, Java Spring Boot, microservices, REST API design, AWS cloud deployment, PostgreSQL/Docker, and strong system debugging & monitoring skills.',
  },
  {
    id: 'ai',
    label: 'AI-Native / Spec-Driven Engineer',
    jd: 'Seeking an engineer experienced with AI coding agents (Claude Code, OpenAI Codex), spec-driven development (OpenSpec), custom AI Agent Skills, React, and scalable backend APIs.',
  },
  {
    id: 'lead',
    label: 'Tech Lead / Scrum Master',
    jd: 'Seeking an experienced Senior Engineer & Scrum Master to mentor developers, lead sprint ceremonies and JIRA delivery, review architecture designs, and drive measurable product reliability.',
  },
];

const KEYWORD_SYNONYMS = {
  react: ['react', 'frontend', 'front-end', 'ui', 'micro-frontend', 'microfrontend'],
  javascript: ['javascript', 'js', 'es6', 'typescript', 'browser'],
  redux: ['redux', 'state'],
  java: ['java', 'spring', 'springboot', 'spring boot', 'backend', 'microservice'],
  rest: ['rest', 'api', 'apis', 'http'],
  aws: ['aws', 'ec2', 'cloud', 'docker', 'infra'],
  scrum: ['scrum', 'agile', 'jira', 'mentor', 'lead', 'sprint'],
  testing: ['test', 'testing', 'automation', 'regression', 'monitoring', 'reliability'],
  dsa: ['dsa', 'algorithm', 'algorithms', 'data structures', 'cs'],
  healthcare: ['healthcare', 'ehr', 'clinical', 'payer', 'authorization'],
  ai: ['claude', 'codex', 'openspec', 'open spec', 'skill', 'skills', 'agent', 'agentic', 'ai', 'llm', 'spec-driven'],
};

const RoleFitMatcher = ({ open, onClose }) => {
  const [jdText, setJdText] = useState(PRESETS[0].jd);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const analysis = useMemo(() => {
    const lower = jdText.toLowerCase();
    const matched = [];
    const bonus = [];

    PROFILE_SKILLS.forEach((skill) => {
      const terms = KEYWORD_SYNONYMS[skill.key] || [skill.key];
      const hit = terms.some((t) => lower.includes(t));
      if (hit) matched.push(skill);
      else bonus.push(skill);
    });

    const rawScore = matched.length === 0 ? 74 : Math.min(98, Math.round(64 + (matched.length / PROFILE_SKILLS.length) * 36));
    return { matched, bonus, score: rawScore };
  }, [jdText]);

  const copyPitch = () => {
    const lines = [
      `Ashish Umrey — Role Match: ${analysis.score}%`,
      ...analysis.matched.slice(0, 4).map((m) => `• ${m.label}: ${m.proof}`),
      'Contact: ashishumrey009@gmail.com | +91 8435389995',
    ].join('\n');
    navigator.clipboard?.writeText(lines);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 1600);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="fit-modal"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="fit-header">
              <div className="fit-title-wrap">
                <Sparkles size={16} style={{ color: 'var(--accent)' }} />
                <div>
                  <h3>Recruiter Role-Fit Analyzer</h3>
                  <p>Pick a role preset or paste any Job Description to inspect verified proof points</p>
                </div>
              </div>
              <button type="button" onClick={onClose} className="cmd-esc-btn" aria-label="Close">
                <X size={15} />
              </button>
            </div>

            <div className="fit-presets">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setJdText(p.jd)}
                  className={`fit-preset-btn${jdText === p.jd ? ' active' : ''}`}
                >
                  <Briefcase size={12} />
                  <span>{p.label}</span>
                </button>
              ))}
            </div>

            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              rows={3}
              className="fit-textarea"
              placeholder="Paste any job description keywords here..."
            />

            <div className="fit-results-grid">
              <div className="fit-score-card">
                <div className="fit-score-ring">
                  <span>{analysis.score}%</span>
                </div>
                <div className="fit-score-label">Verified Match</div>
                <div className="fit-score-sub">
                  {analysis.matched.length} direct skill hits + 5+ yrs production proof
                </div>
                <button type="button" onClick={copyPitch} className="fit-copy-btn">
                  {copiedSummary ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedSummary ? 'Copied Summary' : 'Copy Fit Summary'}</span>
                </button>
              </div>

              <div className="fit-proof-list">
                <div className="fit-proof-head">MATCHED EVIDENCE FROM EXPERIENCE</div>
                {analysis.matched.slice(0, 5).map((item) => (
                  <div key={item.key} className="fit-proof-item">
                    <CheckCircle2 size={14} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong>{item.label}</strong>
                      <p>{item.proof}</p>
                    </div>
                  </div>
                ))}
                {analysis.matched.length === 0 && (
                  <div className="fit-proof-empty">
                    Add keywords like React, Java, Spring Boot, AWS, or Scrum above to highlight direct matches.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RoleFitMatcher;
