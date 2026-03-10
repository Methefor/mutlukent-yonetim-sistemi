import { NavLink } from 'react-router'
import { LayoutDashboard, FileText, Settings } from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { to: '/reports', label: 'Raporlar', icon: <FileText className="h-4 w-4" /> },
  { to: '/settings', label: 'Ayarlar', icon: <Settings className="h-4 w-4" /> },
]

export function DesktopSidebar() {
  return (
    <aside className="hidden w-60 flex-col border-r bg-background lg:flex">
      {/* Logo */}
      <div className="flex h-14 items-center border-b px-6">
        <span className="font-semibold tracking-tight">Mutlukent</span>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
