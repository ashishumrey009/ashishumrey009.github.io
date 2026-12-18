import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, Copy, Check } from 'lucide-react';

const COMMAND_RESPONSES = {
  help: [
    'Available commands:',
    '  whoami      — Role, location & current mission',
    '  impact      — Measurable production metrics shipped',
    '  stack       — Primary frontend, backend & cloud tools',
    '  contact     — Email, phone & LinkedIn coordinates',
    '  resume      — Open downloadable PDF resume',
    '  clear       — Clear terminal history',
  ],
  whoami: [
    'Ashish Umrey — Senior Member of Technical Staff @ Athenahealth',
    'Scrum Master (Nov 2024 – Present) | M.Tech CSE (MNNIT Allahabad)',
    'Location: Chennai, Tamil Nadu, India · 5+ Years Experience',
  ],
  impact: [
    '• +27% agent productivity via Z-pattern AuthOps UI revamp',
    '• -20% AWS EC2 cost via micro-frontend & direct browser APIs',
    '• +34% automation with config-driven payer enrichment framework',
    '• -30% production incidents & -90% manual regression effort',
    '• Supporting 2–3K daily users & ~50K healthcare tasks/day',
  ],
  stack: [
    'Frontend   : React, Redux, JavaScript (ES6+), HTML5/CSS3, SAP UI5',
    'Backend    : Java Spring Boot, REST APIs, Microservices, Flask',
    'Cloud/QA   : AWS EC2, Docker, PostgreSQL, E2E Test Automation, JIRA',
    'AI/Agentic : Claude Code, OpenAI Codex, OpenSpec, AI Agent Skills',
  ],
  contact: [
    'Email    : ashishumrey009@gmail.com',
    'Phone    : +91 8435389995',
    'LinkedIn : linkedin.com/in/ashishumrey',
    'Status   : Open to senior engineering & remote opportunities',
  ],
};

const QUICK_CMDS = ['whoami', 'impact', 'stack', 'contact', 'resume', 'clear'];

const InteractiveTerminal = ({ onCopyEmail }) => {
  const [history, setHistory] = useState([
    { type: 'cmd', text: 'contact --info' },
    ...COMMAND_RESPONSES.contact.map((line) => ({ type: 'out', text: line })),
    { type: 'hint', text: 'Tip: Type "help" or click any command chip below to interact.' },
  ]);
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const execute = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([{ type: 'hint', text: 'Terminal cleared. Type "help" to list commands.' }]);
      return;
    }

    if (cmd === 'resume') {
      window.open(`${process.env.PUBLIC_URL}/Ashish_Umrey_Senior_Engineer.pdf`, '_blank', 'noopener,noreferrer');
      setHistory((prev) => [
        ...prev,
        { type: 'cmd', text: raw },
        { type: 'out', text: '✓ Opening Ashish_Umrey_Senior_Engineer.pdf in a new tab...' },
      ]);
      return;
    }

    if (cmd === 'hire' || cmd === 'email') {
      window.location.href = 'mailto:ashishumrey009@gmail.com';
      setHistory((prev) => [
        ...prev,
        { type: 'cmd', text: raw },
        { type: 'out', text: '✓ Launching mail client → ashishumrey009@gmail.com' },
      ]);
      return;
    }

    const lines = COMMAND_RESPONSES[cmd];
    if (lines) {
      setHistory((prev) => [
        ...prev,
        { type: 'cmd', text: raw },
        ...lines.map((line) => ({ type: 'out', text: line })),
      ]);
    } else {
      setHistory((prev) => [
        ...prev,
        { type: 'cmd', text: raw },
        { type: 'err', text: `Command not found: "${cmd}". Try "help", "impact", "stack", or "contact".` },
      ]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    execute(input);
    setInput('');
  };

  return (
    <div className="cli-card">
      <div className="cli-topbar">
        <div className="cli-dots">
          <span style={{ background: '#FF5F57' }} />
          <span style={{ background: '#FEBC2E' }} />
          <span style={{ background: '#28C840' }} />
        </div>
        <div className="cli-title">
          <Terminal size={12} />
          <span>ashish@studio ~ interactive-cli</span>
        </div>
        <button
          type="button"
          className="cli-copy-btn"
          onClick={() => {
            onCopyEmail();
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
        </button>
      </div>

      <div ref={bodyRef} className="cli-body">
        {history.map((item, i) => (
          <div key={i} className={`cli-line cli-${item.type}`}>
            {item.type === 'cmd' && <span className="cli-prompt">→ </span>}
            <span>{item.text}</span>
          </div>
        ))}
      </div>

      <div className="cli-quick-row">
        {QUICK_CMDS.map((c) => (
          <button key={c} type="button" onClick={() => execute(c)} className="cli-chip">
            ${c}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="cli-input-bar">
        <span className="cli-prompt">→</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (e.g. help, impact, stack, resume)..."
          className="cli-input"
          aria-label="Interactive portfolio terminal"
        />
        <button type="submit" className="cli-send-btn" aria-label="Run command">
          <Send size={13} />
        </button>
      </form>
    </div>
  );
};

export default InteractiveTerminal;
