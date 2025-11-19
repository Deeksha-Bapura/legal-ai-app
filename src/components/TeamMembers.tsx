import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Search, Plus, Mail, Phone, Briefcase, Calendar, Edit, Trash2, UserCheck, Award } from 'lucide-react'

interface TeamMember {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: 'admin' | 'lawyer' | 'paralegal' | 'staff'
  department: string
  status: 'active' | 'away' | 'offline'
  joinedDate: string
  casesAssigned: number
  tasksCompleted: number
}

const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    firstName: 'Ananya',
    lastName: 'Vashist',
    email: 'ananya.v@legalai.com',
    phone: '+1 (555) 123-4567',
    role: 'lawyer',
    department: 'Corporate Law',
    status: 'active',
    joinedDate: '2023-01-15',
    casesAssigned: 12,
    tasksCompleted: 45
  },
  {
    id: '2',
    firstName: 'Rahul',
    lastName: 'Sharma',
    email: 'rahul.s@legalai.com',
    phone: '+1 (555) 234-5678',
    role: 'lawyer',
    department: 'Criminal Law',
    status: 'active',
    joinedDate: '2023-03-20',
    casesAssigned: 8,
    tasksCompleted: 32
  },
  {
    id: '3',
    firstName: 'Priya',
    lastName: 'Patel',
    email: 'priya.p@legalai.com',
    phone: '+1 (555) 345-6789',
    role: 'paralegal',
    department: 'Family Law',
    status: 'away',
    joinedDate: '2023-06-10',
    casesAssigned: 5,
    tasksCompleted: 28
  },
  {
    id: '4',
    firstName: 'David',
    lastName: 'Chen',
    email: 'david.c@legalai.com',
    phone: '+1 (555) 456-7890',
    role: 'admin',
    department: 'Administration',
    status: 'active',
    joinedDate: '2022-11-05',
    casesAssigned: 0,
    tasksCompleted: 156
  },
  {
    id: '5',
    firstName: 'Sarah',
    lastName: 'Williams',
    email: 'sarah.w@legalai.com',
    phone: '+1 (555) 567-8901',
    role: 'staff',
    department: 'Support',
    status: 'offline',
    joinedDate: '2024-01-12',
    casesAssigned: 0,
    tasksCompleted: 12
  }
]

export function TeamMembers() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(mockTeamMembers)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newMember, setNewMember] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'lawyer' as TeamMember['role'],
    department: ''
  })

  const filteredMembers = teamMembers.filter(member =>
    `${member.firstName} ${member.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.department.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getRoleBadgeColor = (role: TeamMember['role']) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-700'
      case 'lawyer':
        return 'bg-blue-100 text-blue-700'
      case 'paralegal':
        return 'bg-green-100 text-green-700'
      case 'staff':
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusColor = (status: TeamMember['status']) => {
    switch (status) {
      case 'active':
        return 'bg-green-500'
      case 'away':
        return 'bg-yellow-500'
      case 'offline':
        return 'bg-gray-400'
    }
  }

  const getStatusText = (status: TeamMember['status']) => {
    switch (status) {
      case 'active':
        return 'Active'
      case 'away':
        return 'Away'
      case 'offline':
        return 'Offline'
    }
  }

  const handleAddMember = () => {
    const member: TeamMember = {
      id: String(teamMembers.length + 1),
      ...newMember,
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      casesAssigned: 0,
      tasksCompleted: 0
    }
    setTeamMembers([...teamMembers, member])
    setIsAddDialogOpen(false)
    setNewMember({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: 'lawyer',
      department: ''
    })
  }

  const handleDeleteMember = (id: string) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id))
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Team Members</h1>
        <p className="text-gray-600">Manage your team and track their performance</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{teamMembers.length}</div>
            <p className="text-xs text-gray-500 mt-1">Active team members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Lawyers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{teamMembers.filter(m => m.role === 'lawyer').length}</div>
            <p className="text-xs text-gray-500 mt-1">Legal professionals</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{teamMembers.reduce((sum, m) => sum + m.casesAssigned, 0)}</div>
            <p className="text-xs text-gray-500 mt-1">Assigned to team</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Tasks Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{teamMembers.reduce((sum, m) => sum + m.tasksCompleted, 0)}</div>
            <p className="text-xs text-gray-500 mt-1">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Add */}
      <div className="bg-white rounded-lg border shadow-sm">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search team members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#2d6b7c] hover:bg-[#3d7b8c]">
                  <Plus size={16} className="mr-2" />
                  Add Team Member
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Team Member</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">First Name</label>
                    <Input
                      value={newMember.firstName}
                      onChange={(e) => setNewMember({ ...newMember, firstName: e.target.value })}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Last Name</label>
                    <Input
                      value={newMember.lastName}
                      onChange={(e) => setNewMember({ ...newMember, lastName: e.target.value })}
                      placeholder="Doe"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <Input
                      type="email"
                      value={newMember.email}
                      onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                      placeholder="john@legalai.com"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone</label>
                    <Input
                      value={newMember.phone}
                      onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Role</label>
                    <select
                      className="w-full px-3 py-2 border rounded-lg"
                      value={newMember.role}
                      onChange={(e) => setNewMember({ ...newMember, role: e.target.value as TeamMember['role'] })}
                    >
                      <option value="lawyer">Lawyer</option>
                      <option value="paralegal">Paralegal</option>
                      <option value="admin">Admin</option>
                      <option value="staff">Staff</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Department</label>
                    <Input
                      value={newMember.department}
                      onChange={(e) => setNewMember({ ...newMember, department: e.target.value })}
                      placeholder="Corporate Law"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button 
                    className="bg-[#2d6b7c] hover:bg-[#3d7b8c]"
                    onClick={handleAddMember}
                  >
                    Add Member
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-[#2d6b7c] text-white">
                        {member.firstName[0]}{member.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-lg">
                        {member.firstName} {member.lastName}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(member.status)}`}></div>
                        <span className="text-xs text-gray-500">{getStatusText(member.status)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <Badge className={getRoleBadgeColor(member.role)}>
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </Badge>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Briefcase size={14} />
                    <span>{member.department}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail size={14} />
                    <span className="truncate">{member.email}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone size={14} />
                    <span>{member.phone}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={14} />
                    <span>Joined {new Date(member.joinedDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-t">
                  <div>
                    <div className="flex items-center gap-1 text-gray-600 mb-1">
                      <UserCheck size={14} />
                      <span className="text-xs">Cases</span>
                    </div>
                    <p className="text-2xl font-semibold">{member.casesAssigned}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-gray-600 mb-1">
                      <Award size={14} />
                      <span className="text-xs">Tasks</span>
                    </div>
                    <p className="text-2xl font-semibold">{member.tasksCompleted}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit size={14} className="mr-1" />
                    Edit
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleDeleteMember(member.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}