import { useEffect, useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';

interface AppSidebarProps {
  /** Module name, shown in the top bar on phones and tablets. */
  title: string;
  /** Changes whenever the user picks another screen; closes the open drawer. */
  activeKey: string | null;
  /** Classes for the desktop sidebar, such as its `lg:w-*` width. */
  className?: string;
  children: ReactNode;
}

/**
 * Module navigation. A fixed column from `lg` up; below that, a top bar with a
 * menu button that opens the same content as a slide-in drawer.
 *
 * The parent must stack on small screens: `flex flex-col lg:flex-row`.
 */
export function AppSidebar({ title, activeKey, className = 'lg:w-64', children }: AppSidebarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [activeKey]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <div className="flex h-14 flex-shrink-0 items-center gap-2 border-b border-dd-border bg-white px-3 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-lg text-dd-text hover:bg-gray-100"
        >
          <Menu className="size-5" />
        </button>
        <span className="truncate text-base font-semibold text-dd-text">{title}</span>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-slate-900/50 lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        data-app-sidebar
        className={`fixed inset-y-0 left-0 z-[70] flex w-72 max-w-[85vw] flex-col overflow-hidden border-r border-dd-border bg-white transition-[transform,visibility] duration-200 lg:visible lg:static lg:z-auto lg:max-w-none lg:flex-shrink-0 lg:translate-x-0 lg:shadow-none lg:transition-[width] ${
          open ? 'visible translate-x-0 shadow-2xl' : 'invisible -translate-x-full'
        } ${className}`}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute right-2 top-2 z-10 flex size-9 items-center justify-center rounded-lg bg-white/90 text-dd-muted shadow-sm hover:bg-gray-100 lg:hidden"
        >
          <X className="size-5" />
        </button>
        {children}
      </aside>
    </>
  );
}
