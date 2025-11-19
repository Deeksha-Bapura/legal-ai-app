import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Building, 
  Calendar, 
  Award,
  Briefcase,
  TrendingUp,
  Clock,
  CheckCircle,
  FileText
} from 'lucide-react'

export function Profile() {
  const profile = {
    firstName: 'Ananya',
    lastName: 'Vashist',
    email: 'ananya.vashist@legalai.com',
    phone: '+1 (555) 123-4567',
    role: 'Senior Lawyer',
    company: 'LEGAL.ai Law Firm',
    department: 'Corporate Law',
    address: '123 Legal Plaza, New York, NY 10001',
    joinedDate: '2023-01-15',
    casesAssigned: 12,
    casesWon: 8,
    tasksCompleted: 45,
    activeHours: 156
  }

  const recentCases = [
    { id: '1', name: 'Johnson Insurance Case', status: 'In Progress', priority: 'High' },
    { id: '2', name: 'Property Dispute', status: 'In Progress', priority: 'Medium' },
    { id: '3', name: 'Employment Case', status: 'Closed', priority: 'High' }
  ]

  const achievements = [
    { title: 'Top Performer', description: 'Highest case win rate this quarter', icon: Award },
    { title: 'Quick Resolver', description: 'Resolved 5 cases in 30 days', icon: TrendingUp },
    { title: 'Team Player', description: 'Helped 10+ team members', icon: CheckCircle }
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">My Profile</h1>
        <p className="text-gray-600">View and manage your profile information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-32 w-32 mb-4">
                  <AvatarFallback className="bg-[#2d6b7c] text-white text-3xl">
                    {profile.firstName[0]}{profile.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-semibold mb-1">
                  {profile.firstName} {profile.lastName}
                </h2>
                <Badge className="mb-4">{profile.role}</Badge>
                
                <div className="w-full space-y-3 text-left mt-6">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail size={16} className="text-gray-500" />
                    <span className="text-gray-700">{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone size={16} className="text-gray-500" />
                    <span className="text-gray-700">{profile.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Building size={16} className="text-gray-500" />
                    <span className="text-gray-700">{profile.company}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Briefcase size={16} className="text-gray-500" />
                    <span className="text-gray-700">{profile.department}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin size={16} className="text-gray-500" />
                    <span className="text-gray-700">{profile.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={16} className="text-gray-500" />
                    <span className="text-gray-700">Joined {new Date(profile.joinedDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-[#2d6b7c] hover:bg-[#3d7b8c]">
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Win Rate</span>
                <span className="text-lg font-semibold text-green-600">67%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Response Time</span>
                <span className="text-lg font-semibold">2.5 hrs</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Client Satisfaction</span>
                <span className="text-lg font-semibold text-green-600">4.8/5</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Performance Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Briefcase className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Cases</p>
                    <p className="text-2xl font-semibold">{profile.casesAssigned}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <CheckCircle className="text-green-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Won</p>
                    <p className="text-2xl font-semibold">{profile.casesWon}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <FileText className="text-purple-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Tasks</p>
                    <p className="text-2xl font-semibold">{profile.tasksCompleted}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <Clock className="text-orange-600" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Hours</p>
                    <p className="text-2xl font-semibold">{profile.activeHours}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {achievements.map((achievement, idx) => {
                  const Icon = achievement.icon
                  return (
                    <div key={idx} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-amber-100 rounded-lg">
                          <Icon className="text-amber-600" size={20} />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Cases */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentCases.map((caseItem) => (
                  <div key={caseItem.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <h4 className="font-semibold">{caseItem.name}</h4>
                      <p className="text-sm text-gray-600">Status: {caseItem.status}</p>
                    </div>
                    <Badge variant={caseItem.priority === 'High' ? 'destructive' : 'secondary'}>
                      {caseItem.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium">Updated Johnson Insurance Case</p>
                    <p className="text-sm text-gray-600">2 hours ago</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium">Uploaded document to Property Dispute</p>
                    <p className="text-sm text-gray-600">5 hours ago</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-2 bg-purple-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium">Completed Employment Case</p>
                    <p className="text-sm text-gray-600">Yesterday</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}