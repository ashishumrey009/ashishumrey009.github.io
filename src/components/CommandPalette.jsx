import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, ArrowRight, Mail, Phone, FileText,
  Palette, Terminal, Briefcase, Code, GraduationCap,
  Award, FolderGit2, X, Copy, Check, Sparkles
} from 'lucide-react';

const CommandPalette = ({
  open,
  onClose,
  onNavigate,
  themes,
  activeThemeId,
  onSelectTheme,
  onCopyEmail,
  onCopyPhone,
  onOpenRoleFit,
}) => {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const actions = [
    { id: 'nav-about', group: 'Navigate', label: 'Go to Hero & Spatial Deck', icon: Terminal, run: () => onNavigate('about') },
    { id: 'nav-lab', group: 'Navigate', label: 'Open Architecture Impact Lab', icon: Code, run: () => onNavigate('skills') },
    { id: 'nav-exp', group: 'Navigate', label: 'Explore Career & Quest Roadmap', icon: Briefcase, run: () => onNavigate('experience') },
    { id: 'nav-proj', group: 'Navigate', label: 'Play Interactive Project Demos', icon: FolderGit2, run: () => onNavigate('projects') },
    { id: 'nav-edu', group: 'Navigate', label: 'Academic Foundation (MNNIT / BIT)', icon: GraduationCap, run: () => onNavigate('education') },
    { id: 'nav-ach', group: 'Navigate', label: 'Achievements & GATE Milestones', icon: Award, run: () => onNavigate('achievements') },
    { id: 'nav-contact', group: 'Navigate', label: 'Open Interactive Terminal Contact', icon: Mail, run: () => onNavigate('contact') },
    {
      id: 'act-email',
      group: 'Quick Actions',
      label: 'Copy Email (ashishumrey009@gmail.com)',
      icon: copiedId === 'act-email' ? Check : Copy,
      run: () => {
        onCopyEmail();
        setCopiedId('act-email');
        setTimeout(() => setCopiedId(null), 1400);
      },
      keepOpen: true,
    },
    {
      id: 'act-phone',
      group: 'Quick Actions',
      label: 'Copy Phone (+91 8435389995)',
      icon: copiedId === 'act-phone' ? Check : Phone,
      run: () => {
        onCopyPhone();
        setCopiedId('act-phone');
        setTimeout(() => setCopiedId(null), 1400);
      },
      keepOpen: true,
    },
    {
      id: 'act-rolefit',
      group: 'Quick Actions',
      label: 'Open Recruiter Role-Fit Analyzer (JD Match)',
      icon: Sparkles,
      run: () => onOpenRoleFit(),
    },
    {
      id: 'act-resume',
      group: 'Quick Actions',
      label: 'Open Resume PDF (Ashish_Umrey_Senior_Engineer.pdf)',
      icon: FileText,
      run: () => window.open(`${process.env.PUBLIC_URL}/Ashish_Umrey_Senior_Engineer.pdf`, '_blank', 'noopener,noreferrer'),
    },
    ...themes.map((t) => ({
      id: `theme-${t.id}`,
      group: 'Studio Theme',
      label: `Switch Palette → ${t.label}${activeThemeId === t.id ? ' (Active)' : ''}`,
      icon: Palette,
      swatch: t.accent,
      run: () => onSelectTheme(t.id),
    })),
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase()) ||
    a.group.toLowerCase().includes(query.toLowerCase())
  );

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
            className="cmd-modal"
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-input-row">
              <Search size={16} className="cmd-search-icon" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose();
                  if (e.key === 'Enter' && filtered[0]) {
                    filtered[0].run();
                    if (!filtered[0].keepOpen) onClose();
                  }
                }}
                placeholder="Type a command, section, or theme..."
                className="cmd-input"
              />
              <button type="button" onClick={onClose} className="cmd-esc-btn" aria-label="Close">
                <X size={14} />
              </button>
            </div>

            <div className="cmd-list">
              {filtered.length === 0 ? (
                <div className="cmd-empty">No matching command found.</div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="cmd-item"
                      onClick={() => {
                        item.run();
                        if (!item.keepOpen) onClose();
                      }}
                    >
                      <div className="cmd-item-left">
                        {item.swatch ? (
                          <span className="cmd-swatch" style={{ background: item.swatch }} />
                        ) : (
                          <Icon size={15} />
                        )}
                        <span>{item.label}</span>
                      </div>
                      <span className="cmd-item-group">
                        {item.group}
                        <ArrowRight size={12} />
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="cmd-footer">
              <span>↵ Execute first match</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
