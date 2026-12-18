import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Cpu, Layers, ShieldCheck, Zap, Activity,
  ArrowRight, Play, CheckCircle2, AlertTriangle, Server
} from 'lucide-react';

const NODES = [
  {
    id: 'zpattern',
    step: '01',
    short: 'Z-Pattern UI',
    title: 'AuthOps Z-Pattern Micro-Frontend',
    layer: 'Frontend · React + Redux',
    metric: '+27%',
    metricLabel: 'Agent Productivity',
    secondary: '2–3K Daily Users · 50K Tasks/Day',
    summary:
      'Redesigned prior-authorization workflows around natural Z-pattern visual scanning so BPO & clinical agents process complex healthcare tasks with minimal eye travel and zero page hops.',
    before: 'Multi-tab legacy forms, slow context switches, 4+ clicks per case',
    after: 'Single-viewport Z-pattern flow, keyboard-first actions, -25% task time',
    icon: Layers,
    demoType: 'zpattern',
  },
  {
    id: 'nobff',
    step: '02',
    short: 'Direct API Edge',
    title: 'Zero-BFF Direct Browser Gateway',
    layer: 'Cloud · AWS EC2 + REST',
    metric: '-20%',
    metricLabel: 'AWS EC2 Cost Saved',
    secondary: 'Eliminated middle-tier hop',
    summary:
      'Removed redundant Backend-for-Frontend proxy servers by enabling direct, secure browser-to-service API orchestration inside a lightweight micro-frontend shell.',
    before: 'Browser → Node BFF Proxy (EC2) → Spring Boot Microservice',
    after: 'Browser Micro-Frontend → Direct Authenticated REST API (Zero BFF)',
    icon: Server,
    demoType: 'nobff',
  },
  {
    id: 'config',
    step: '03',
    short: 'Config Engine',
    title: 'Config-Driven Payer Enrichment',
    layer: 'Architecture · Schema-Driven UI',
    metric: '+34%',
    metricLabel: 'Workflow Automation',
    secondary: '0 duplicated payer codebases',
    summary:
      'Built a declarative JSON configuration engine where payer-specific rules, fields, and validations render dynamically without branching UI code.',
    before: 'Custom hardcoded React forms per healthcare payer',
    after: 'Single schema-driven renderer adapting dynamically per payer rules',
    icon: Cpu,
    demoType: 'config',
  },
  {
    id: 'errors',
    step: '04',
    short: 'Error Contracts',
    title: 'Backend-Driven Error & Safety Nets',
    layer: 'Reliability · Spring Boot + Monitoring',
    metric: '-30%',
    metricLabel: 'Production Issues',
    secondary: '-90% Manual Regression Effort',
    summary:
      'Designed unified REST error-code contracts between Java Spring Boot microservices and React UI plus automated E2E scenarios and telemetry alerts.',
    before: 'Generic 500 banners, manual QA cycles, reactive incident triage',
    after: 'Semantic error contracts + automated safety nets & instant recovery UI',
    icon: ShieldCheck,
    demoType: 'errors',
  },
];

const PAYER_CONFIGS = {
  AETNA: {
    payer: 'Aetna Commercial',
    turnaround: '24h SLA',
    autoVerify: true,
    fields: ['NPI Number', 'ICD-10 Diagnosis', 'CPT Procedure', 'Clinical Notes PDF'],
    rule: 'Auto-enriches member eligibility & pre-fills ICD-10 from EHR.',
  },
  UHC: {
    payer: 'UnitedHealthcare',
    turnaround: 'Same-Day Electronic',
    autoVerify: true,
    fields: ['Member ID', 'Auth Type (Urgent/Std)', 'Facility Tax ID', 'Prior Therapy Log'],
    rule: 'Skips manual fax initiation when electronic prior-auth score > 0.85.',
  },
};

const ERROR_SAMPLES = {
  AUTH_422_DOC: {
    code: 'AUTH_422_MISSING_CLINICAL_DOC',
    severity: 'Actionable',
    uiAction: 'Inline Upload Drawer Triggered',
    message: 'Clinical justification required for CPT 72148 — attach PDF to auto-resubmit.',
  },
  PAYER_503_RETRY: {
    code: 'PAYER_503_GATEWAY_TIMEOUT',
    severity: 'Resilient Retry',
    uiAction: 'Queued in Safety Net (Auto-Retry 30s)',
    message: 'Payer gateway busy. Draft preserved locally; background worker retrying.',
  },
};

const ArchitectureLab = () => {
  const [activeId, setActiveId] = useState('zpattern');
  const [compareMode, setCompareMode] = useState('after'); // 'before' | 'after'
  const [selectedPayer, setSelectedPayer] = useState('AETNA');
  const [selectedErr, setSelectedErr] = useState('AUTH_422_DOC');
  const [pingStep, setPingStep] = useState(0);

  const activeNode = NODES.find((n) => n.id === activeId) || NODES[0];

  const triggerPing = () => {
    setPingStep(1);
    setTimeout(() => setPingStep(2), 350);
    setTimeout(() => setPingStep(0), 1100);
  };

  return (
    <div className="arch-lab">
      {/* Header Bar */}
      <div className="arch-lab-top">
        <div className="arch-lab-badge">
          <Activity size={13} />
          <span>INTERACTIVE PRODUCTION ARCHITECTURE LAB</span>
        </div>
        <div className="arch-mode-toggle">
          <button
            type="button"
            onClick={() => setCompareMode('before')}
            className={compareMode === 'before' ? 'active' : ''}
          >
            Legacy State
          </button>
          <button
            type="button"
            onClick={() => setCompareMode('after')}
            className={compareMode === 'after' ? 'active' : ''}
          >
            Shipped Architecture
          </button>
        </div>
      </div>

      {/* Node Selector Pipeline */}
      <div className="arch-pipeline">
        {NODES.map((node, idx) => {
          const Icon = node.icon;
          const isActive = node.id === activeId;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`arch-node-btn${isActive ? ' active' : ''}`}
              >
                <div className="arch-node-head">
                  <span className="arch-node-step">{node.step}</span>
                  <span className="arch-node-metric">{node.metric}</span>
                </div>
                <div className="arch-node-title">
                  <Icon size={15} />
                  <span>{node.short}</span>
                </div>
                <div className="arch-node-sub">{node.metricLabel}</div>
              </button>
              {idx < NODES.length - 1 && (
                <div className="arch-connector" aria-hidden="true">
                  <ArrowRight size={14} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Active Node Interactive Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="arch-stage"
        >
          <div className="arch-stage-left">
            <div className="arch-layer-tag">{activeNode.layer}</div>
            <h3 className="arch-stage-title">{activeNode.title}</h3>
            <p className="arch-stage-summary">{activeNode.summary}</p>

            <div className="arch-diff-box">
              <div className="arch-diff-label">
                {compareMode === 'after' ? 'SHIPPED IMPACT' : 'PREVIOUS BOTTLENECK'}
              </div>
              <div className={`arch-diff-text ${compareMode}`}>
                {compareMode === 'after' ? activeNode.after : activeNode.before}
              </div>
            </div>
          </div>

          {/* Interactive Live Simulation Panel */}
          <div className="arch-stage-right">
            <div className="arch-sim-header">
              <span>LIVE SANDBOX PREVIEW</span>
              <span className="arch-sim-stat">{activeNode.secondary}</span>
            </div>

            {activeNode.demoType === 'zpattern' && (
              <div className="arch-sim-body">
                <div className="z-pattern-grid">
                  <div className="z-step">1. Patient & Payer Scan</div>
                  <div className="z-arrow">→</div>
                  <div className="z-step">2. Auto-Enriched Orders</div>
                  <div className="z-diag">↙</div>
                  <div className="z-step">3. Rules Check</div>
                  <div className="z-arrow">→</div>
                  <div className="z-step highlight">4. One-Click Submit</div>
                </div>
                <div className="arch-sim-note">
                  Visual eye-path follows Z-order top-left to bottom-right — cutting task completion time by 25%.
                </div>
              </div>
            )}

            {activeNode.demoType === 'nobff' && (
              <div className="arch-sim-body">
                <div className="nobff-flow">
                  <div className={`flow-box ${pingStep === 1 ? 'pulse' : ''}`}>React Micro-FE</div>
                  <span className="flow-arrow">
                    {compareMode === 'before' ? '→ [EC2 BFF] →' : '══ Direct TLS ══▶'}
                  </span>
                  <div className={`flow-box ${pingStep === 2 ? 'pulse' : ''}`}>Spring Boot API</div>
                </div>
                <button type="button" onClick={triggerPing} className="arch-sim-action">
                  <Play size={12} />
                  <span>
                    {pingStep === 0
                      ? 'Simulate Request Trace'
                      : pingStep === 1
                      ? 'Dispatching from Browser...'
                      : '200 OK · Direct Hop Complete'}
                  </span>
                </button>
              </div>
            )}

            {activeNode.demoType === 'config' && (
              <div className="arch-sim-body">
                <div className="payer-tabs">
                  {Object.keys(PAYER_CONFIGS).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedPayer(key)}
                      className={`payer-tab${selectedPayer === key ? ' active' : ''}`}
                    >
                      {PAYER_CONFIGS[key].payer}
                    </button>
                  ))}
                </div>
                <div className="payer-preview">
                  <div className="payer-meta">
                    <span>SLA: {PAYER_CONFIGS[selectedPayer].turnaround}</span>
                    <span>
                      <CheckCircle2 size={12} style={{ display: 'inline', marginRight: 4 }} />
                      Zero Code Change
                    </span>
                  </div>
                  <div className="payer-fields">
                    {PAYER_CONFIGS[selectedPayer].fields.map((f) => (
                      <span key={f} className="payer-field-chip">{f}</span>
                    ))}
                  </div>
                  <div className="arch-sim-note">{PAYER_CONFIGS[selectedPayer].rule}</div>
                </div>
              </div>
            )}

            {activeNode.demoType === 'errors' && (
              <div className="arch-sim-body">
                <div className="payer-tabs">
                  {Object.keys(ERROR_SAMPLES).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedErr(key)}
                      className={`payer-tab${selectedErr === key ? ' active' : ''}`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
                <div className="err-preview">
                  <div className="err-code-row">
                    <AlertTriangle size={13} />
                    <code>{ERROR_SAMPLES[selectedErr].code}</code>
                  </div>
                  <div className="err-msg">{ERROR_SAMPLES[selectedErr].message}</div>
                  <div className="err-action-pill">
                    <Zap size={11} />
                    <span>UI Reaction: {ERROR_SAMPLES[selectedErr].uiAction}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ArchitectureLab;
