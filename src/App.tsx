import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Dashboard } from './components/Dashboard'
import { CaseDetail } from './components/CaseDetail'
import { ClientManagement } from './components/ClientManagement'
import { Billing } from './components/Billing'
import { Settings } from './components/Settings'
import { TeamMembers } from './components/TeamMembers'
import { Activities } from './components/Activities'
import { Profile } from './components/Profile'
import './App.css'

export type Page = 'dashboard' | 'cases' | 'clients' | 'team' | 'billing' | 'activities' | 'profile' | 'settings'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)

  const handleCaseSelect = (caseId: string) => {
    setSelectedCaseId(caseId)
    setCurrentPage('cases')
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && <Dashboard onCaseSelect={handleCaseSelect} />}
        {currentPage === 'cases' && <CaseDetail caseId={selectedCaseId} />}
        {currentPage === 'clients' && <ClientManagement />}
        {currentPage === 'billing' && <Billing />}
        {currentPage === 'team' && <TeamMembers />}
        {currentPage === 'activities' && <Activities />}
        {currentPage === 'profile' && <Profile />}
        {currentPage === 'settings' && <Settings />}
      </main>
    </div>
  )
}

export default App