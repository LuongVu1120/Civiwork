'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Users,
  Building2,
  Clock,
  Calculator,
  FileText,
  Settings,
  BarChart3,
  Home
} from 'lucide-react'

const navigation = [
  { name: 'Trang chủ', href: '/', icon: Home },
  { name: 'Nhân viên', href: '/employees', icon: Users },
  { name: 'Dự án', href: '/projects', icon: Building2 },
  { name: 'Chấm công', href: '/attendance', icon: Clock },
  { name: 'Tính lương', href: '/payroll', icon: Calculator },
  { name: 'Báo cáo', href: '/reports', icon: BarChart3 },
  { name: 'Thu chi', href: '/expenses', icon: FileText },
  { name: 'Cài đặt', href: '/settings', icon: Settings },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn('flex h-full w-64 flex-col bg-gray-900', className)}>
      <div className="flex h-16 items-center px-6">
        <h1 className="text-xl font-bold text-white">CiviWork</h1>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                )}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-gray-700 p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 rounded-full bg-gray-600 flex items-center justify-center">
              <span className="text-sm font-medium text-white">A</span>
            </div>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">Admin User</p>
            <p className="text-xs text-gray-400">admin@civiwork.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}
