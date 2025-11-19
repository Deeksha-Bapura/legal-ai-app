import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useState } from 'react'
import { 
  Search, 
  FileText, 
  Upload, 
  UserPlus, 
  Edit, 
  Trash2, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Calendar,
  MessageSquare,
  Send
} from 'lucide-react'

interface Activity {
  id: string
  type: 'case_created' | 'case_updated' | 'document_uploaded' | 'user_added' | 'case_deleted' | 'hearing_scheduled' | 'comment_added' | 'invoice_sent'
  title: string
  description: string
  user: string
  timestamp: string
  caseId?: string
  caseName?: string
}

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'case_created',
    title: 'New case created',
    description: 'Johnson Insurance Case created',
    user: 'Ananya Vashist',
    timestamp: '2024-11-18T10:30:00',
    caseId: '1',
    caseName: 'Johnson Insurance Case'
  },
  {
    id: '2',
    type: 'document_uploaded',
    title: 'Document uploaded',
    description: 'Contract_Agreement.pdf uploaded to case',
    user: 'Rahul Sharma',
    timestamp: '2024-11-18T09:15:00',
    caseId: '2',
    caseName: 'Property Dispute'
  },
  {
    id: '3',
    type: 'hearing_scheduled',
    title: 'Hearing scheduled',
    description: 'Court hearing scheduled for December 5th',
    user: 'Priya Patel',
    timestamp: '2024-11-18T08:45:00',
    caseId: '1',
    caseName: 'Johnson Insurance Case'
  },
  {
    id: '4',
    type: 'user_added',
    title: 'Team member added',
    description: 'Sarah Williams joined the team',
    user: 'David Chen',
    timestamp: '2024-11-17T16:20:00'
  },
  {
    id: '5',
    type: 'case_updated',
    title: 'Case status updated',
    description: 'Status changed from Pending to In Progress',
    user: 'Ananya Vashist',
    timestamp: '2024-11-17T14:30:00',
    caseId: '3',
    caseName: 'Employment Case'
  },
  {
    id: '6',
    type: 'invoice_sent',
    title: 'Invoice sent',
    description: 'Invoice INV-2024-002 sent to client',
    user: 'David Chen',
    timestamp: '2024-11-17T11:00:00'
  },
  {
    id: '7',
    type: 'comment_added',
    title: 'Comment added',
    description: 'New comment on case discussion',
    user: 'Rahul Sharma',
    timestamp: '2024-11-17T09:30:00',
    caseId: '2',
    caseName: 'Property Dispute'
  },
  {
    id: '8',
    type: 'document_uploaded',
    title: 'Evidence uploaded',
    description: 'Medical_Records.pdf uploaded',
    user: 'Priya Patel',
    timestamp: '2024-11-16T15:45:00',
    caseId: '1',
    caseName: 'Johnson Insurance Case'
  }
]

export function Activities() {
  const [activities] = useState<Activity[]>(mockActivities)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredActivities = activities.filter(activity =>
    activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.user.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'case_created':
        return <FileText className="text-blue-600" size={20} />
      case 'case_updated':
        return <Edit className="text-green-600" size={20} />
      case 'document_uploaded':
        return <Upload className="text-purple-600" size={20} />
      case 'user_added':
        return <UserPlus className="text-teal-600" size={20} />
      case 'case_deleted':
        return <Trash2 className="text-red-600" size={20} />
      case 'hearing_scheduled':
        return <Calendar className="text-orange-600" size={20} />
      case 'comment_added':
        return <MessageSquare className="text-indigo-600" size={20} />
      case 'invoice_sent':
        return <Send className="text-green-600" size={20} />
    }
  }

  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'case_created':
        return 'bg-blue-50 border-blue-200'
      case 'case_updated':
        return 'bg-green-50 border-green-200'
      case 'document_uploaded':
        return 'bg-purple-50 border-purple-200'
      case 'user_added':
        return 'bg-teal-50 border-teal-200'
      case 'case_deleted':
        return 'bg-red-50 border-red-200'
      case 'hearing_scheduled':
        return 'bg-orange-50 border-orange-200'
      case 'comment_added':
        return 'bg-indigo-50 border-indigo-200'
      case 'invoice_sent':
        return 'bg-green-50 border-green-200'
    }
  }

  const getTimeAgo = (timestamp: string) => {
    const now = new Date()
    const time = new Date(timestamp)
    const diffInMs = now.getTime() - time.getTime()
    const diffInMins = Math.floor(diffInMs / 60000)
    const diffInHours = Math.floor(diffInMs / 3600000)
    const diffInDays = Math.floor(diffInMs / 86400000)

    if (diffInMins < 60) return `${diffInMins} minutes ago`
    if (diffInHours < 24) return `${diffInHours} hours ago`
    if (diffInDays === 1) return 'Yesterday'
    if (diffInDays < 7) return `${diffInDays} days ago`
    return time.toLocaleDateString()
  }

  const filterByType = (type?: Activity['type']) => {
    if (!type) return filteredActivities
    return filteredActivities.filter(a => a.type === type)
  }

  const ActivityList = ({ activities: list }: { activities: Activity[] }) => (
    <div className="space-y-4">
      {list.map((activity) => (
        <Card key={activity.id} className={`border ${getActivityColor(activity.type)} hover:shadow-md transition-shadow`}>
          <CardContent className="p-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{activity.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={12} />
                    <span>{getTimeAgo(activity.timestamp)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-600">by <span className="font-medium">{activity.user}</span></span>
                  {activity.caseName && (
                    <Badge variant="outline" className="text-xs">
                      {activity.caseName}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      {list.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <AlertCircle className="mx-auto h-12 w-12 mb-4 text-gray-400" />
          <p>No activities found</p>
        </div>
      )}
    </div>
  )

  const todayActivities = filteredActivities.filter(a => {
    const today = new Date().toDateString()
    const activityDate = new Date(a.timestamp).toDateString()
    return today === activityDate
  })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Activities</h1>
        <p className="text-gray-600">Track all activities and updates across your organization</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Clock className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Today's Activities</p>
                <p className="text-2xl font-semibold">{todayActivities.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Upload className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Documents</p>
                <p className="text-2xl font-semibold">{activities.filter(a => a.type === 'document_uploaded').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Case Updates</p>
                <p className="text-2xl font-semibold">{activities.filter(a => a.type === 'case_updated' || a.type === 'case_created').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Calendar className="text-orange-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Hearings</p>
                <p className="text-2xl font-semibold">{activities.filter(a => a.type === 'hearing_scheduled').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg border shadow-sm">
        <div className="p-6 border-b">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="p-6">
          <TabsList className="mb-6">
            <TabsTrigger value="all">All ({filteredActivities.length})</TabsTrigger>
            <TabsTrigger value="cases">Cases ({filterByType('case_created').length + filterByType('case_updated').length})</TabsTrigger>
            <TabsTrigger value="documents">Documents ({filterByType('document_uploaded').length})</TabsTrigger>
            <TabsTrigger value="hearings">Hearings ({filterByType('hearing_scheduled').length})</TabsTrigger>
            <TabsTrigger value="team">Team ({filterByType('user_added').length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <ActivityList activities={filteredActivities} />
          </TabsContent>

          <TabsContent value="cases">
            <ActivityList activities={[...filterByType('case_created'), ...filterByType('case_updated')]} />
          </TabsContent>

          <TabsContent value="documents">
            <ActivityList activities={filterByType('document_uploaded')} />
          </TabsContent>

          <TabsContent value="hearings">
            <ActivityList activities={filterByType('hearing_scheduled')} />
          </TabsContent>

          <TabsContent value="team">
            <ActivityList activities={filterByType('user_added')} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}