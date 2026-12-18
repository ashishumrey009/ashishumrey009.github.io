import React, { useState } from 'react';
import { ExternalLink, Play, RotateCcw, CheckCircle2, XCircle, Activity, BookOpen, Brain } from 'lucide-react';

const QUIZ_QUESTIONS = [
  {
    q: 'Which architecture change cut AWS EC2 costs by ~20% at Athenahealth?',
    options: ['Adding more BFF proxies', 'Lightweight Micro-Frontend + Direct Browser APIs', 'Monolithic JSP rewrite'],
    answer: 1,
  },
  {
    q: 'How were payer-specific prior-auth workflows scaled without code duplication?',
    options: ['Copy-pasting components per payer', 'Config-driven data-enrichment UI framework', 'Manual agent spreadsheets'],
    answer: 1,
  },
  {
    q: 'Which algorithm class is ideal for non-linear network traffic classification?',
    options: ['Random Forest / Ensemble Trees', 'Bubble Sort', 'Static DNS Lookup'],
    answer: 0,
  },
];

const TRAFFIC_PROFILES = [
  {
    id: 'https',
    label: 'HTTPS Burst',
    packetLen: '1,420 B',
    interArrival: '4.2 ms',
    entropy: '0.94 (TLS 1.3)',
    prediction: 'Encrypted Web Stream',
    confidence: '98.4%',
    model: 'Random Forest (M.Tech Benchmark)',
  },
  {
    id: 'voip',
    label: 'VoIP RTP',
    packetLen: '214 B',
    interArrival: '20.0 ms',
    entropy: '0.61 (G.711)',
    prediction: 'Real-Time Voice Stream',
    confidence: '96.9%',
    model: 'Gradient Boosted Trees',
  },
  {
    id: 'ssh',
    label: 'SSH Tunnel',
    packetLen: '380 B',
    interArrival: '11.5 ms',
    entropy: '0.91 (Interactive)',
    prediction: 'Interactive Shell Session',
    confidence: '95.2%',
    model: 'SVM + Flow Features',
  },
];

const InteractiveProjects = () => {
  // Pdhantu mini quiz state
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // ML Traffic Classifier state
  const [trafficId, setTrafficId] = useState('https');
  const [scanning, setScanning] = useState(false);

  const currentQ = QUIZ_QUESTIONS[qIdx];
  const traffic = TRAFFIC_PROFILES.find((t) => t.id === trafficId) || TRAFFIC_PROFILES[0];

  const chooseOption = (idx) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQ.answer) setScore((s) => s + 1);
  };

  const nextQuestion = () => {
    if (qIdx + 1 >= QUIZ_QUESTIONS.length) {
      setQuizDone(true);
    } else {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const resetQuiz = () => {
    setQIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setQuizDone(false);
  };

  const runTrafficScan = (id) => {
    setTrafficId(id);
    setScanning(true);
    setTimeout(() => setScanning(false), 380);
  };

  return (
    <div className="proj-interactive-grid">
      {/* Project 1: Pdhantu Classes */}
      <div className="proj-card-modern">
        <div className="proj-card-top">
          <div className="proj-title-group">
            <div className="proj-badge-icon">
              <BookOpen size={18} />
            </div>
            <div>
              <h3 className="proj-name">Pdhantu Classes</h3>
              <p className="proj-sub">Online Test Platform · Live Interactive Demo</p>
            </div>
          </div>
          <a
            href="https://github.com/Pdhantu-Classes"
            target="_blank"
            rel="noopener noreferrer"
            className="proj-ext-btn"
          >
            <span>GitHub</span>
            <ExternalLink size={13} />
          </a>
        </div>

        <p className="proj-desc">
          A real-time student assessment & performance tracking web platform built with React and Flask REST APIs. Try a live 3-question test engine simulation below:
        </p>

        {/* Live Quiz Sandbox */}
        <div className="proj-sandbox">
          <div className="proj-sandbox-bar">
            <span>LIVE TEST ENGINE</span>
            <span>
              Score: {score}/{QUIZ_QUESTIONS.length}
            </span>
          </div>

          {!quizDone ? (
            <div className="quiz-box">
              <div className="quiz-q">
                Q{qIdx + 1}. {currentQ.q}
              </div>
              <div className="quiz-opts">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = selectedOpt === idx;
                  const isCorrect = idx === currentQ.answer;
                  let stateClass = '';
                  if (selectedOpt !== null) {
                    if (isCorrect) stateClass = ' correct';
                    else if (isPicked) stateClass = ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => chooseOption(idx)}
                      className={`quiz-opt${stateClass}`}
                    >
                      <span>{opt}</span>
                      {selectedOpt !== null && isCorrect && <CheckCircle2 size={14} />}
                      {selectedOpt !== null && isPicked && !isCorrect && <XCircle size={14} />}
                    </button>
                  );
                })}
              </div>
              {selectedOpt !== null && (
                <button type="button" onClick={nextQuestion} className="quiz-next-btn">
                  {qIdx + 1 === QUIZ_QUESTIONS.length ? 'Finish Test' : 'Next Question →'}
                </button>
              )}
            </div>
          ) : (
            <div className="quiz-result">
              <div className="quiz-result-score">
                Completed · {score} / {QUIZ_QUESTIONS.length} Correct
              </div>
              <button type="button" onClick={resetQuiz} className="quiz-next-btn">
                <RotateCcw size={12} /> Retake Quiz
              </button>
            </div>
          )}
        </div>

        <div className="proj-tech-row">
          {['React', 'JavaScript', 'Flask (Python)', 'REST API'].map((t) => (
            <span key={t} className="proj-tech-pill">{t}</span>
          ))}
        </div>
      </div>

      {/* Project 2: Network Traffic Classifier */}
      <div className="proj-card-modern">
        <div className="proj-card-top">
          <div className="proj-title-group">
            <div className="proj-badge-icon">
              <Brain size={18} />
            </div>
            <div>
              <h3 className="proj-name">Network Traffic Classifier</h3>
              <p className="proj-sub">M.Tech Thesis · MNNIT Allahabad</p>
            </div>
          </div>
          <span className="proj-status-tag">ML Research</span>
        </div>

        <p className="proj-desc">
          Implemented and benchmarked supervised ML classifiers for encrypted & flow-based network traffic identification. Pick a packet capture profile to inspect feature extraction:
        </p>

        {/* Live Packet Classifier Sandbox */}
        <div className="proj-sandbox">
          <div className="proj-sandbox-bar">
            <span>PACKET FLOW SIMULATOR</span>
            <span>
              <Activity size={12} style={{ display: 'inline', marginRight: 4 }} />
              {scanning ? 'Classifying...' : traffic.confidence}
            </span>
          </div>

          <div className="ml-profile-row">
            {TRAFFIC_PROFILES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => runTrafficScan(p.id)}
                className={`ml-profile-btn${trafficId === p.id ? ' active' : ''}`}
              >
                <Play size={11} />
                <span>{p.label}</span>
              </button>
            ))}
          </div>

          <div className="ml-telemetry-grid">
            <div className="ml-tele-cell">
              <span>Avg Packet</span>
              <strong>{traffic.packetLen}</strong>
            </div>
            <div className="ml-tele-cell">
              <span>IAT Delta</span>
              <strong>{traffic.interArrival}</strong>
            </div>
            <div className="ml-tele-cell">
              <span>Payload Entropy</span>
              <strong>{traffic.entropy}</strong>
            </div>
          </div>

          <div className="ml-prediction-bar">
            <div>
              <div className="ml-pred-label">Predicted Class</div>
              <div className="ml-pred-val">{scanning ? 'Analyzing flow vectors...' : traffic.prediction}</div>
            </div>
            <div className="ml-pred-model">{traffic.model}</div>
          </div>
        </div>

        <div className="proj-tech-row">
          {['Python', 'scikit-learn', 'Machine Learning', 'Data Analysis'].map((t) => (
            <span key={t} className="proj-tech-pill">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InteractiveProjects;
