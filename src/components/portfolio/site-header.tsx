import { navLinks } from '@/constants/site';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-term-line/70 bg-term-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-5 px-5 py-1.5 sm:px-8 sm:py-2.5">
        <a href="#about" className="inline-flex min-h-11 items-center font-mono font-bold text-mint sm:mr-auto">
          ~/siddhi
        </a>
        <nav
          aria-label="Sections"
          className="-mx-1.5 flex w-[calc(100%+0.75rem)] justify-between overflow-x-auto sm:mx-0 sm:w-auto sm:justify-start sm:gap-1"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-1.5 text-[14px] text-fg transition-colors hover:text-mint sm:px-2 sm:text-[15px]"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
