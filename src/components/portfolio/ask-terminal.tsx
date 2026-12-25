'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { quickQuestions } from '@/constants/site';
import { gsap, REDUCED_MOTION } from '@/lib/gsap';
import { completions, run, type Line, type Tone } from '@/lib/terminal-commands';

type Entry = { id: number; command: string; lines: Line[] };

const toneClass: Record<Tone, string> = {
  fg: 'text-fg',
  ink: 'text-ink',
  mint: 'text-mint',
  dim: 'text-dim',
  blue: 'text-signal-blue',
  violet: 'text-signal-violet',
  amber: 'text-signal-amber',
  red: 'text-signal-red',
};

const initial: Entry[] = [
  { id: 1, command: 'about', lines: run('about') as Line[] },
  { id: 2, command: 'help', lines: run('help') as Line[] },
];

function Prompt() {
  return (
    <>
      <span className="text-mint">siddhi@portfolio</span>
      <span className="text-dim">:~$ </span>
    </>
  );
}

export function AskTerminal() {
  const [history, setHistory] = useState<Entry[]>(initial);
  const [input, setInput] = useState('');
  const [past, setPast] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const nextId = useRef(3);
  const logRef = useRef<HTMLDivElement>(null);
  const typing = useRef<gsap.core.Tween | null>(null);
  const grew = useRef(false);

  // Keep the newest answer in view inside the terminal (never scrolls the page).
  useEffect(() => {
    if (!grew.current) return;
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: window.matchMedia(REDUCED_MOTION).matches ? 'auto' : 'smooth' });
  }, [history]);

  useEffect(() => () => void typing.current?.kill(), []);

  const exec = useCallback((raw: string) => {
    const command = raw.trim();
    if (command) setPast((p) => [...p, command]);
    setCursor(-1);
    setInput('');
    const out = run(command);
    grew.current = true;
    if (out === 'clear') {
      setHistory([]);
      return;
    }
    setHistory((h) => [...h, { id: nextId.current++, command, lines: out }].slice(-20));
  }, []);

  /** Types the command into the prompt like a person would, then runs it (GSAP). */
  const type = useCallback(
    (command: string) => {
      typing.current?.kill();
      if (window.matchMedia(REDUCED_MOTION).matches) {
        exec(command);
        return;
      }
      const progress = { i: 0 };
      typing.current = gsap.to(progress, {
        i: command.length,
        duration: Math.min(0.6, command.length * 0.045),
        ease: 'none',
        onUpdate: () => setInput(command.slice(0, Math.round(progress.i))),
        onComplete: () => {
          typing.current = null;
          exec(command);
        },
      });
    },
    [exec],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      exec(input);
    } else if (e.key === 'Tab') {
      const v = input.trim().toLowerCase();
      const match = v && completions.find((w) => w.startsWith(v) && w !== v);
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    } else if (e.key === 'ArrowUp' && past.length) {
      e.preventDefault();
      const c = cursor < 0 ? past.length - 1 : Math.max(0, cursor - 1);
      setCursor(c);
      setInput(past[c]);
    } else if (e.key === 'ArrowDown' && cursor >= 0) {
      e.preventDefault();
      const c = cursor + 1;
      if (c >= past.length) {
        setCursor(-1);
        setInput('');
      } else {
        setCursor(c);
        setInput(past[c]);
      }
    }
  };

  return (
    <section id="ask" aria-labelledby="ask-title" className="mx-auto max-w-page px-5 py-10 sm:px-8">
      <div className="mb-5">
        <h2 id="ask-title" className="text-[34px] font-bold leading-tight text-ink sm:text-[40px]">
          Ask my terminal
        </h2>
        <p className="mt-1.5 max-w-[760px] text-soft">
          Not a terminal person? No problem. Click any button and it types for you, or ask in plain words like
          “projects” or “how do I contact you”.
        </p>
      </div>

      <div className="flex flex-wrap items-stretch gap-5">
        <div className="flex min-w-0 flex-[999_1_620px] flex-col overflow-hidden rounded-2xl border border-term-line bg-term-panel shadow-[0_30px_80px_-30px_rgba(45,212,191,0.25)] focus-within:border-mint-strong">
          <div className="flex items-center gap-2 border-b border-term-line bg-term-raised px-4 py-2.5">
            <span aria-hidden className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span aria-hidden className="h-3 w-3 rounded-full bg-signal-amber" />
            <span aria-hidden className="h-3 w-3 rounded-full bg-signal-green" />
            <span className="ml-3 hidden whitespace-nowrap font-mono text-[12.5px] text-dim sm:inline">siddhi@portfolio: ~</span>
            <button
              type="button"
              onClick={() => exec('clear')}
              className="ml-auto min-h-9 whitespace-nowrap rounded-md border border-term-line px-3 font-mono text-[12.5px] text-soft transition-colors hover:border-mint-strong hover:text-mint"
            >
              Clear screen
            </button>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-label="Terminal output"
            className="flex h-[420px] flex-col gap-3.5 overflow-y-auto px-4 py-4 font-mono text-[13.5px] leading-relaxed sm:h-[460px] sm:px-5"
          >
            {history.length === 0 && <p className="text-dim">Screen cleared. Ask something below.</p>}
            {history.map((entry) => (
              <div key={entry.id}>
                <div>
                  <Prompt />
                  <span className="text-ink">{entry.command}</span>
                </div>
                {entry.lines.map((line, i) => {
                  if (line.kind === 'link') {
                    const external = line.href.startsWith('http');
                    return (
                      <div key={i} className="whitespace-pre-wrap">
                        <a
                          href={line.href}
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="text-mint underline-offset-4 hover:underline"
                        >
                          {line.text}
                        </a>
                      </div>
                    );
                  }
                  if (line.kind === 'actions') {
                    return (
                      <div key={i} className="flex flex-wrap gap-2 py-1.5">
                        {line.actions.map((a) => (
                          <button
                            key={a.command}
                            type="button"
                            onClick={() => type(a.command)}
                            className="min-h-9 rounded-md border border-mint-strong px-3 text-[12.5px] text-mint transition-colors hover:bg-term-hover"
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    );
                  }
                  return (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap ${toneClass[line.tone ?? 'fg']} ${line.bold ? 'font-bold' : ''} ${line.indent ? 'pl-[2ch]' : ''}`}
                    >
                      {line.text}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-term-line px-4 py-3 font-mono text-[13.5px] sm:px-5">
            <label htmlFor="term-in" className="hidden flex-none whitespace-pre sm:block">
              <Prompt />
            </label>
            <input
              id="term-in"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-label="Ask the terminal something, for example projects"
              placeholder="ask something, e.g. projects"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className="min-w-0 flex-1 bg-transparent text-ink caret-mint outline-none placeholder:text-dim"
            />
            <button
              type="button"
              onClick={() => exec(input)}
              className="min-h-9 flex-none rounded-md bg-mint px-3.5 text-[13px] font-bold text-mint-ink transition-colors hover:bg-mint-soft"
            >
              Run ↵
            </button>
          </div>
        </div>

        <div className="order-first flex min-w-0 flex-[1_1_300px] flex-col gap-2.5 lg:order-none">
          <p className="font-mono text-[12.5px] text-dim">Quick questions: click one</p>
          <div className="grid grid-cols-2 gap-2">
            {quickQuestions.map((q) => (
              <button
                key={q.command}
                type="button"
                onClick={() => type(q.command)}
                className="flex min-h-14 flex-col items-start justify-center gap-0.5 rounded-xl border border-term-line bg-term-raised px-3.5 py-2.5 text-left transition-colors hover:border-mint hover:bg-term-hover"
              >
                <span className="text-[15px] font-semibold text-ink">{q.label}</span>
                <span className="font-mono text-[11.5px] text-dim">runs: {q.command}</span>
              </button>
            ))}
          </div>
          <p className="mt-1 text-[13.5px] text-dim">Tip: Tab finishes a word, and the ↑ ↓ keys bring back earlier questions.</p>
        </div>
      </div>
    </section>
  );
}
