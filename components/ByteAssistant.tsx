'use client';

import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { links } from '@/data/portfolio';

const greetings =
  "Hi, I'm Byte. I can show you Kashyap's experience, skills, resume, or contact info.";

const commandMap: Record<string, string> = {
  skills: 'Opening Skills.archive...',
  experience: 'Streaming Experience.log...',
  contact: 'Dialing Contact.card...',
  resume: 'Fetching Resume.pdf from the floppy disk...',
  about: 'Opening About.txt...',
  'who is kashyap':
    'Kashyap is a software engineer focused on AI-powered product experiences, full-stack systems, backend infrastructure, and reliable user-facing software.'
};

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function ByteDog() {
  return (
    <div className="relative h-16 w-16 shrink-0 animate-floaty" aria-hidden="true">
      <div className="absolute left-3 top-2 h-10 w-11 border-2 border-slate-900 bg-[#d8b174] shadow-pixel">
        <div className="absolute -left-3 top-1 h-6 w-4 border-2 border-slate-900 bg-[#9b6a3e]" />
        <div className="absolute -right-3 top-1 h-6 w-4 border-2 border-slate-900 bg-[#9b6a3e]" />
        <div className="absolute left-2 top-3 h-2 w-2 bg-slate-950" />
        <div className="absolute right-2 top-3 h-2 w-2 bg-slate-950" />
        <div className="absolute left-4 top-5 h-3 w-4 border-2 border-slate-900 bg-[#f0d6aa]" />
        <div className="absolute left-5 top-5 h-1.5 w-1.5 bg-slate-950" />
      </div>
      <div className="absolute bottom-1 left-1 h-5 w-12 border-2 border-slate-900 bg-[#c99052]">
        <div className="absolute -right-3 top-0 h-2 w-4 border-2 border-slate-900 bg-[#c99052]" />
        <div className="absolute bottom-[-8px] left-1 h-2 w-2 bg-slate-950" />
        <div className="absolute bottom-[-8px] right-1 h-2 w-2 bg-slate-950" />
      </div>
    </div>
  );
}

export function ByteAssistant() {
  const [minimized, setMinimized] = useState(false);
  const [message, setMessage] = useState(greetings);
  const [input, setInput] = useState('');

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (window.matchMedia('(max-width: 639px)').matches) {
        setMinimized(true);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  function handleNavigate(section: 'experience' | 'skills' | 'contact' | 'about') {
    setMessage(commandMap[section]);
    scrollToSection(section);
  }

  const quickActions = [
    { label: 'Experience', action: () => handleNavigate('experience') },
    { label: 'Skills', action: () => handleNavigate('skills') },
    { label: 'Contact', action: () => handleNavigate('contact') },
    {
      label: 'Resume',
      action: () => {
        setMessage(commandMap.resume);
        window.open(links.resume, '_blank', 'noopener,noreferrer');
      }
    }
  ];

  function handleCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    setInput('');

    if (!command) {
      setMessage('Awaiting command. Try skills, experience, contact, resume, about, or who is Kashyap.');
      return;
    }

    if (command === 'resume') {
      setMessage(commandMap.resume);
      window.open(links.resume, '_blank', 'noopener,noreferrer');
      return;
    }

    if (command === 'skills' || command === 'experience' || command === 'contact' || command === 'about') {
      handleNavigate(command);
      return;
    }

    setMessage(
      commandMap[command] ?? 'Command not found. Try skills, experience, contact, or resume.'
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-[calc(100vw-2rem)] sm:bottom-6 sm:left-6">
      <AnimatePresence initial={false}>
        {minimized ? (
          <motion.button
            key="byte-min"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={() => setMinimized(false)}
            className="retro-button flex items-center gap-2 px-3 py-2 font-mono text-xs font-bold text-phosphor"
            aria-label="Open Byte assistant"
          >
            <ByteDog />
            Byte
          </motion.button>
        ) : (
          <motion.aside
            key="byte-panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="w-[min(24rem,calc(100vw-2rem))] border-2 border-bevel bg-panel/95 shadow-crt backdrop-blur"
            aria-label="Byte assistant"
          >
            <div className="flex items-center justify-between border-b-2 border-bevel bg-gradient-to-r from-phosphor to-electric px-3 py-2 text-ink">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em]">Byte.helper</p>
              <button
                type="button"
                onClick={() => setMinimized(true)}
                className="border border-ink/70 bg-[#d7d5c7] px-2 font-mono text-xs font-bold"
                aria-label="Minimize Byte assistant"
              >
                _
              </button>
            </div>
            <div className="grid gap-3 p-3 sm:grid-cols-[auto_1fr]">
              <ByteDog />
              <div className="min-w-0">
                <div className="border border-slate-500 bg-slate-950/80 p-3 font-mono text-xs leading-5 text-slate-100">
                  {message}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {quickActions.map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      onClick={action.action}
                      className="retro-button px-2 py-2 font-mono text-xs font-bold text-slate-100"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
                <form onSubmit={handleCommand} className="mt-3 flex gap-2">
                  <label htmlFor="byte-command" className="sr-only">
                    Type a command for Byte
                  </label>
                  <input
                    id="byte-command"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="skills"
                    className="min-w-0 flex-1 border border-slate-500 bg-ink px-3 py-2 font-mono text-xs text-white placeholder:text-slate-500"
                  />
                  <button type="submit" className="retro-button px-3 py-2 font-mono text-xs font-bold text-phosphor">
                    Run
                  </button>
                </form>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
