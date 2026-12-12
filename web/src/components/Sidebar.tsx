"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/nav";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav className="flex w-60 shrink-0 flex-col border-r border-slate-800 bg-slate-950">
      <div className="border-b border-slate-800 px-4 py-4">
        <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400">Cyprus</div>
        <div className="text-sm font-semibold text-slate-100">Property Intelligence</div>
      </div>
      <ul className="flex-1 overflow-y-auto py-2">
        {NAV.map(({ href, label, icon: Icon, blocker }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                className={`flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                  active ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                <Icon size={16} aria-hidden />
                <span className="flex-1 truncate">{label}</span>
                {blocker && <span className="h-1.5 w-1.5 rounded-full bg-amber-500" title={`Blocked: ${blocker}`} />}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-slate-800 px-4 py-3 text-[11px] leading-snug text-slate-500">
        Pre-release. No production data loaded.
      </div>
    </nav>
  );
}
