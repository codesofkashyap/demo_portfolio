'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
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

const quickActionLabels = ['Experience', 'Skills', 'Contact', 'Resume'] as const;

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

type ByteAction = 'idle' | 'sniff' | 'fetch' | 'point' | 'wave' | 'confused';

function ByteDog({ action = 'idle' }: { action?: ByteAction }) {
  return (
    <div className={`byte-dog byte-dog--${action} relative h-[6.4rem] w-[8rem] shrink-0`} aria-hidden="true">
      <svg
        viewBox="0 0 184 136"
        className="h-full w-full drop-shadow-[0_0_16px_rgba(113,247,198,0.22)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="byteFur" x1="38" x2="146" y1="19" y2="116" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFE4B5" />
            <stop offset="0.34" stopColor="#D99C5A" />
            <stop offset="0.72" stopColor="#9D6035" />
            <stop offset="1" stopColor="#6D3F24" />
          </linearGradient>
          <linearGradient id="byteUnderFur" x1="64" x2="117" y1="70" y2="121" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF3D8" />
            <stop offset="1" stopColor="#D9A768" />
          </linearGradient>
          <radialGradient id="byteMuzzle" cx="0" cy="0" r="1" gradientTransform="matrix(33 18 -22.5 41.25 60 62)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF7E5" />
            <stop offset="0.6" stopColor="#F2C98E" />
            <stop offset="1" stopColor="#B97640" />
          </radialGradient>
          <linearGradient id="byteTail" x1="132" x2="174" y1="52" y2="19" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A66437" />
            <stop offset="0.58" stopColor="#D99A56" />
            <stop offset="1" stopColor="#FFE9BC" />
          </linearGradient>
          <radialGradient id="byteEye" cx="0" cy="0" r="1" gradientTransform="matrix(5 6 -5.4 4.5 53 51)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2B1B12" />
            <stop offset="1" stopColor="#050A10" />
          </radialGradient>
        </defs>

        <ellipse className="byte-shadow" cx="94" cy="120" rx="62" ry="9" fill="#000814" opacity="0.35" />
        <g className="byte-heart">
          <path
            d="M150 30C150 25 155 23 158 27C161 23 167 25 167 30C167 36 158 41 158 41C158 41 150 36 150 30Z"
            fill="#FF89A6"
            stroke="#07111D"
            strokeWidth="2"
          />
        </g>

        <g className="byte-tail">
          <path
            d="M136 58C151 55 166 43 168 27C170 14 156 9 149 20C144 28 151 38 159 31"
            stroke="#07111D"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M136 58C151 55 166 43 168 27C170 14 156 9 149 20C144 28 151 38 159 31"
            stroke="url(#byteTail)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <g className="byte-body">
          <path
            d="M47 62C60 43 91 39 118 48C140 55 151 73 144 91C136 113 106 121 74 114C45 108 33 82 47 62Z"
            fill="url(#byteFur)"
            stroke="#07111D"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M65 70C81 58 115 61 129 76C116 71 90 71 65 80C60 78 60 73 65 70Z"
            fill="url(#byteUnderFur)"
            opacity="0.72"
          />
          <path
            d="M82 49C96 45 116 48 129 57"
            stroke="#FFE4B9"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.55"
          />

          <g className="byte-leg byte-back-leg">
            <path
              d="M103 93C109 101 108 115 101 122H88C94 113 92 102 86 96"
              fill="#C57D43"
              stroke="#07111D"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M89 121H106" stroke="#FFE9C5" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g className="byte-leg byte-back-leg-alt">
            <path
              d="M126 87C134 98 132 115 124 122H110C116 112 114 100 107 92"
              fill="#B76D38"
              stroke="#07111D"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M111 121H130" stroke="#FFE9C5" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g className="byte-leg byte-front-leg-alt">
            <path
              d="M60 90C67 101 64 114 57 122H43C50 113 49 101 43 94"
              fill="#B96F3A"
              stroke="#07111D"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M43 121H62" stroke="#FFE9C5" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g className="byte-leg byte-front-leg">
            <path
              d="M77 92C84 103 81 115 73 122H59C67 113 65 102 58 95"
              fill="#D09150"
              stroke="#07111D"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M60 121H78" stroke="#FFE9C5" strokeWidth="4" strokeLinecap="round" />
          </g>

          <path
            d="M67 88C83 98 114 97 130 85"
            stroke="#FFE6B9"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>

        <g className="byte-head">
          <path
            d="M37 49C26 39 24 22 35 13C47 18 56 31 57 45"
            fill="#8C512F"
            stroke="#07111D"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M82 49C95 39 99 23 89 13C75 18 65 31 64 45"
            fill="#8C512F"
            stroke="#07111D"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M25 54C25 31 40 16 61 16C82 16 96 31 96 54C96 78 82 93 61 93C40 93 25 78 25 54Z"
            fill="url(#byteFur)"
            stroke="#07111D"
            strokeWidth="4"
          />
          <path
            d="M38 62C38 47 47 38 61 38C75 38 84 47 84 62C84 78 75 88 61 88C47 88 38 78 38 62Z"
            fill="url(#byteMuzzle)"
          />
          <path
            d="M37 35C44 23 55 18 61 18C69 18 82 25 89 40C80 35 72 33 61 33C51 33 43 34 37 35Z"
            fill="#FFE0A4"
            opacity="0.68"
          />
          <path d="M42 43C47 39 53 39 57 43" stroke="#5D351F" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          <path d="M67 43C72 39 78 39 82 43" stroke="#5D351F" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          <ellipse className="byte-eye" cx="51" cy="52" rx="6.5" ry="8" fill="url(#byteEye)" />
          <ellipse className="byte-eye" cx="73" cy="52" rx="6.5" ry="8" fill="url(#byteEye)" />
          <circle cx="53" cy="49" r="2.2" fill="#FFFFFF" />
          <circle cx="75" cy="49" r="2.2" fill="#FFFFFF" />
          <path
            d="M57 63C59 61 63 61 65 63C64 68 63 70 61 70C59 70 58 68 57 63Z"
            fill="#06101C"
          />
          <path
            d="M49 75C56 80 67 80 74 75"
            stroke="#06101C"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="39" cy="64" rx="5" ry="3" fill="#FF9EB5" opacity="0.45" />
          <ellipse cx="83" cy="64" rx="5" ry="3" fill="#FF9EB5" opacity="0.45" />
          <path
            d="M42 88C49 98 76 98 82 88"
            stroke="#39A5FF"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="57" y="88" width="9" height="9" rx="1.5" fill="#71F7C6" stroke="#07111D" strokeWidth="2" />
          <path d="M59.5 92.5H63.5" stroke="#07111D" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

export function ByteAssistant() {
  const [minimized, setMinimized] = useState(false);
  const [message, setMessage] = useState(greetings);
  const [input, setInput] = useState('');
  const [dogAction, setDogAction] = useState<ByteAction>('idle');
  const actionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (window.matchMedia('(max-width: 639px)').matches) {
        setMinimized(true);
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);

      if (actionTimeout.current) {
        clearTimeout(actionTimeout.current);
      }
    };
  }, []);

  function triggerDogAction(action: ByteAction) {
    if (actionTimeout.current) {
      clearTimeout(actionTimeout.current);
    }

    setDogAction(action);
    actionTimeout.current = setTimeout(() => setDogAction('idle'), 1800);
  }

  function handleNavigate(section: 'experience' | 'skills' | 'contact' | 'about') {
    triggerDogAction(section === 'experience' ? 'point' : section === 'skills' ? 'sniff' : 'wave');
    setMessage(commandMap[section]);
    scrollToSection(section);
  }

  function handleQuickAction(label: (typeof quickActionLabels)[number]) {
    if (label === 'Resume') {
      triggerDogAction('fetch');
      setMessage(commandMap.resume);
      window.open(links.resume, '_blank', 'noopener,noreferrer');
      return;
    }

    handleNavigate(label.toLowerCase() as 'experience' | 'skills' | 'contact');
  }


  function handleCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    setInput('');

    if (!command) {
      setMessage('Awaiting command. Try skills, experience, contact, resume, about, or who is Kashyap.');
      return;
    }

    if (command === 'resume') {
      triggerDogAction('fetch');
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
    triggerDogAction(commandMap[command] ? 'wave' : 'confused');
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
            <ByteDog action={dogAction} />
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
              <ByteDog action={dogAction} />
              <div className="min-w-0">
                <div className="border border-slate-500 bg-slate-950/80 p-3 font-mono text-xs leading-5 text-slate-100">
                  {message}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {quickActionLabels.map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => handleQuickAction(label)}
                      className="retro-button px-2 py-2 font-mono text-xs font-bold text-slate-100"
                    >
                      {label}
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
