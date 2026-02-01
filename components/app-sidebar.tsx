'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Camera, Settings, Zap, Activity, Route, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AppSidebar() {
  const pathname = usePathname()

  const navItems = [
    {
      label: 'Overview',
      href: '/',
      icon: BarChart3,
    },
    {
      label: 'Live Monitoring',
      href: '/monitoring',
      icon: Activity,
    },
    {
      label: 'Analytics',
      href: '/analytics',
      icon: Route,
    },
    {
      label: 'Infrastructure',
      href: '/infrastructure',
      icon: Zap,
    },
    {
      label: 'System Health',
      href: '/health',
      icon: Camera,
    },
    {
      label: 'Settings',
      href: '/settings',
      icon: Settings,
    },
  ]

  return (
    <aside className="w-64 border-r border-sidebar-border bg-sidebar text-sidebar-foreground h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-primary">AxleSense</h1>
        <p className="text-xs text-sidebar-foreground/60 mt-1">Traffic Monitoring</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? 'default' : 'ghost'}
                className={`w-full justify-start gap-3 ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-2">
        <div className="text-xs text-sidebar-foreground/60 px-3 py-2">
          Admin
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  )
}
