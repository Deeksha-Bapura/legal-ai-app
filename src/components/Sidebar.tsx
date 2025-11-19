import { LayoutDashboard, Briefcase, Users, UsersRound, CreditCard, Activity, User, Settings } from 'lucide-react'
import type { Page } from '../App'

interface SidebarProps {
  currentPage: Page
  setCurrentPage: (page: Page) => void
}

export function Sidebar({ currentPage, setCurrentPage }: SidebarProps) {
  const mainMenuItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'cases' as Page, label: 'All Cases', icon: Briefcase },
    { id: 'clients' as Page, label: 'Clients Management', icon: Users },
    { id: 'team' as Page, label: 'Team Members', icon: UsersRound },
    { id: 'billing' as Page, label: 'Billing', icon: CreditCard },
    { id: 'activities' as Page, label: 'Activities', icon: Activity },
  ]

  const accountItems = [
    { id: 'profile' as Page, label: 'Profile', icon: User },
    { id: 'settings' as Page, label: 'Settings', icon: Settings },
  ]

  return (
    <div className="w-64 bg-[#2d6b7c] text-white flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-light tracking-wide">LEGAL.ai</h1>
      </div>

      <nav className="flex-1 px-4">
        <div className="mb-8">
          <p className="text-xs font-semibold text-gray-300 mb-3 px-3">MAIN</p>
          <div className="space-y-1">
            {mainMenuItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-[#3d7b8c] text-white'
                      : 'text-gray-200 hover:bg-[#3d7b8c] hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-300 mb-3 px-3">ACCOUNT</p>
          <div className="space-y-1">
            {accountItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-[#3d7b8c] text-white'
                      : 'text-gray-200 hover:bg-[#3d7b8c] hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>
    </div>
  )
}