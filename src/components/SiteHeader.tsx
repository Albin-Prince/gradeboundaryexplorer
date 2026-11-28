import { useEffect, useRef, useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { ChevronDown, GraduationCap, Menu, Search, Sparkles, X } from 'lucide-react';

import { useSession } from '@/hooks/useSession';
import { GCSE_LATEST_YEAR } from '@/lib/gcse-years';
import { SubjectSearch, SubjectSearchPanel } from './SubjectSearch';
import { UserMenu } from './UserMenu';

const PRIMARY = [
  { label: 'Grade boundaries', to: '/gcse' },
  { label: 'Past papers', to: '/courses', exact: true },
  { label: 'A-Level', to: '/courses/a-level' },
];

const TOOLS = [
  { label: 'Compare boundaries', to: '/explorer', detail: 'Two boards, side by side' },
  { label: 'Grade calculator', to: '/predictor', detail: 'Turn a mark into a grade' },
  { label: 'My progress', to: '/mocks', detail: 'Mocks, papers and tests' },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const session = useSession();
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setToolsOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!toolsOpen) return;
    const onDown = (event: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) setToolsOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [toolsOpen]);

  useEffect(() => {
    if (!open && !toolsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setToolsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, toolsOpen]);

  const isActive = (to: string, exact = false) =>
    exact ? pathname === to : pathname === to || pathname.startsWith(to + '/');
  const toolActive = TOOLS.some((item) => isActive(item.to));

  return (
    <>
      <div className="bg-[#0b1437] text-white">
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-center gap-2 px-4 text-center text-[12.5px]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c9f24d]" aria-hidden="true" />
          <p className="truncate">
            <span className="sm:hidden">
              <span className="font-semibold text-[#c9f24d]">June {GCSE_LATEST_YEAR} is in.</span>{' '}
              Check your boundary.
            </span>
            <span className="hidden sm:inline">
              <span className="font-semibold text-[#c9f24d]">
                June {GCSE_LATEST_YEAR} GCSE boundaries are in.
              </span>{' '}
              Check what you needed for each grade.
            </span>
          </p>
          <Link
            to="/gcse"
            className="hidden shrink-0 font-semibold text-[#c9f24d] hover:underline sm:inline"
          >
            Check yours →
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#ececec] bg-white">
        <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 rounded-xl py-1"
            aria-label="Grade Explorer home"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#265bf6] text-white shadow-[0_1px_2px_rgba(38,91,246,0.4)]">
              <GraduationCap className="h-[19px] w-[19px]" aria-hidden="true" />
            </span>
            <span className="text-[18px] font-extrabold tracking-[-0.035em] text-[#0a0a0a]">
              Grade Explorer
            </span>
          </Link>

          <nav aria-label="Main" className="ml-3 hidden items-center gap-0.5 lg:flex">
            {PRIMARY.map((item) => {
              const active = isActive(item.to, item.exact);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3 py-2 text-[14.5px] font-medium transition-colors ${
                    active
                      ? 'bg-[#eef2fe] text-[#265bf6]'
                      : 'text-[#323232] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div ref={toolsRef} className="relative">
              <button
                type="button"
                onClick={() => setToolsOpen((value) => !value)}
                aria-expanded={toolsOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[14.5px] font-medium transition-colors ${
                  toolActive
                    ? 'bg-[#eef2fe] text-[#265bf6]'
                    : 'text-[#323232] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]'
                }`}
              >
                Tools
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {toolsOpen ? (
                <div
                  role="menu"
                  className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-[#e8e8e8] bg-white p-1.5 shadow-[0_24px_48px_-20px_rgba(16,24,40,0.3)]"
                >
                  {TOOLS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setToolsOpen(false)}
                      className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[#f6f6f6]"
                    >
                      <span className="block text-sm font-semibold text-[#171717]">
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#6b6b6b]">{item.detail}</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <SubjectSearch />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full text-[#323232] transition-colors hover:bg-[#f5f5f5] xl:hidden"
              aria-label="Search GCSE or A-Level subjects"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <UserMenu />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full text-[#323232] transition-colors hover:bg-[#f5f5f5] lg:hidden"
              aria-expanded={open}
              aria-controls="site-mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div id="site-mobile-nav" className="border-t border-[#ececec] bg-white lg:hidden">
            <nav aria-label="Mobile" className="mx-auto w-full max-w-7xl px-4 py-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setSearchOpen(true);
                }}
                className="mb-2 flex w-full items-center gap-2 rounded-xl border border-[#ececec] px-3 py-3 text-left text-[15px] font-medium text-[#323232]"
              >
                <Search className="h-4 w-4 text-[#6b6b6b]" />
                Search GCSE or A-Level
              </button>
              {PRIMARY.map((item) => {
                const active = isActive(item.to, item.exact);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium transition-colors ${
                      active ? 'bg-[#eef2fe] text-[#265bf6]' : 'text-[#323232] hover:bg-[#f5f5f5]'
                    }`}
                  >
                    {item.label}
                    {active ? <span className="h-1.5 w-1.5 rounded-full bg-[#265bf6]" /> : null}
                  </Link>
                );
              })}
              <p className="mt-4 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8b8b8b]">
                Tools
              </p>
              {TOOLS.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium transition-colors ${
                      active ? 'bg-[#eef2fe] text-[#265bf6]' : 'text-[#323232] hover:bg-[#f5f5f5]'
                    }`}
                  >
                    {item.label}
                    {active ? <span className="h-1.5 w-1.5 rounded-full bg-[#265bf6]" /> : null}
                  </Link>
                );
              })}
            </nav>
            {session === null ? (
              <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 border-t border-[#ececec] px-4 py-3">
                <span className="text-xs text-[#6b6b6b]">Free to use, no ads</span>
                <Link
                  to="/auth"
                  search={{ next: pathname === "/auth" ? "/" : pathname }}
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold text-[#265bf6]"
                >
                  Sign in or create an account
                </Link>
              </div>
            ) : null}
          </div>
        ) : null}
      </header>

      <SubjectSearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
