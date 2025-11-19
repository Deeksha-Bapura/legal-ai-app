import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Search, Upload } from 'lucide-react'

interface DashboardProps {
  onCaseSelect: (caseId: string) => void
}

const mockCases = [
  {
    id: '546372890',
    title: "Johnson Insurance Case",
    keywords: ['Insurance Case', 'High Priority', 'Frequent Hearing'],
    status: 'In progress',
    priority: 'High',
    stage: 'Preliminary Stage',
    assignedTo: 'Ananya Vashist',
    court: 'Delhi Court',
    hearingCount: 2
  },
  {
    id: '546372891',
    title: "Smith Property Dispute",
    keywords: ['Property', 'Medium Priority', 'Civil Case'],
    status: 'In progress',
    priority: 'Medium',
    stage: 'Discovery',
    assignedTo: 'Rahul Sharma',
    court: 'Mumbai Court',
    hearingCount: 5
  },
  {
    id: '546372892',
    title: "Anderson Employment Case",
    keywords: ['Employment', 'High Priority', 'Negotiation'],
    status: 'In progress',
    priority: 'High',
    stage: 'Mediation',
    assignedTo: 'Priya Patel',
    court: 'Bangalore Court',
    hearingCount: 3
  }
]

export function Dashboard({ onCaseSelect }: DashboardProps) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your legal cases and activities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">24</div>
            <p className="text-xs text-gray-500 mt-1">+3 from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Active Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">18</div>
            <p className="text-xs text-gray-500 mt-1">Currently in progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Upcoming Hearings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">7</div>
            <p className="text-xs text-gray-500 mt-1">Next 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Resolved This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">6</div>
            <p className="text-xs text-gray-500 mt-1">Cases closed</p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-lg border shadow-sm">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Recent Cases</h2>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6b7c]"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#2d6b7c] text-white rounded-lg text-sm hover:bg-[#3d7b8c] transition-colors">
                <Upload size={16} />
                Upload case files
              </button>
            </div>
          </div>
        </div>

        <div className="divide-y">
          {mockCases.map((caseItem) => (
            <div
              key={caseItem.id}
              onClick={() => onCaseSelect(caseItem.id)}
              className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg mb-1">{caseItem.title}</h3>
                  <p className="text-sm text-gray-500">Case ID: #{caseItem.id}</p>
                </div>
                <Badge
                  variant={caseItem.priority === 'High' ? 'destructive' : 'secondary'}
                  className={caseItem.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}
                >
                  {caseItem.priority}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {caseItem.keywords.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs rounded-md"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 text-xs">Status</p>
                  <p className="font-medium text-amber-600">{caseItem.status}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Assigned to</p>
                  <p className="font-medium">{caseItem.assignedTo}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Court</p>
                  <p className="font-medium">{caseItem.court}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Stage</p>
                  <p className="font-medium text-green-600">{caseItem.stage}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Hearings</p>
                  <p className="font-medium">{caseItem.hearingCount} Hearings</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
