import { NavLink, Outlet } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: 'Atlas', end: true },
  { to: '/daily', label: 'Lá hôm nay', end: false },
  { to: '/three', label: 'Trải 3 lá', end: false },
  { to: '/deck', label: 'Bộ 36 lá', end: false },
]

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <NavLink to="/" className="group inline-flex items-baseline gap-2.5">
            <span className="font-display text-xl font-medium tracking-tight">
              Lenormand
            </span>
            <span className="eyebrow hidden sm:inline">Atlas · 36 điểm báo</span>
          </NavLink>
          <nav className="flex flex-wrap items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative px-3 py-1.5 text-[0.9rem] font-medium transition-colors ${
                    isActive
                      ? 'text-ink after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-brass'
                      : 'text-ink-soft hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-6 pb-20 pt-12">
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-2 px-6 py-5 text-xs text-ink-soft">
          <p>Atlas bói bài Lenormand · 36 điểm báo từ những vật thể đời thường.</p>
          <p className="italic">Chỉ để chiêm nghiệm, không phải lời tiên tri.</p>
        </div>
      </footer>
    </div>
  )
}
