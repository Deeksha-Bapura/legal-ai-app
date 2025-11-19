import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Search, Plus, DollarSign, FileText, Download, Eye, Send, Clock } from 'lucide-react'

interface Invoice {
  id: string
  invoiceNumber: string
  clientName: string
  caseTitle: string
  amount: number
  status: 'paid' | 'pending' | 'overdue' | 'draft'
  issueDate: string
  dueDate: string
  description: string
}

const mockInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    clientName: 'John Smith',
    caseTitle: 'Johnson Insurance Case',
    amount: 5000,
    status: 'paid',
    issueDate: '2024-10-01',
    dueDate: '2024-10-31',
    description: 'Legal consultation and case preparation'
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    clientName: 'Sarah Johnson',
    caseTitle: 'Property Dispute',
    amount: 3500,
    status: 'pending',
    issueDate: '2024-11-01',
    dueDate: '2024-11-30',
    description: 'Court representation and documentation'
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    clientName: 'Michael Brown',
    caseTitle: 'Employment Case',
    amount: 4200,
    status: 'overdue',
    issueDate: '2024-09-15',
    dueDate: '2024-10-15',
    description: 'Legal consultation and mediation services'
  },
  {
    id: '4',
    invoiceNumber: 'INV-2024-004',
    clientName: 'Emily Davis',
    caseTitle: 'Contract Review',
    amount: 1500,
    status: 'draft',
    issueDate: '2024-11-15',
    dueDate: '2024-12-15',
    description: 'Contract analysis and legal advice'
  }
]

export function Billing() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newInvoice, setNewInvoice] = useState({
    clientName: '',
    caseTitle: '',
    amount: '',
    description: '',
    dueDate: ''
  })

  const filteredInvoices = invoices.filter(invoice =>
    invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.caseTitle.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: Invoice['status']) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-700'
      case 'pending':
        return 'bg-blue-100 text-blue-700'
      case 'overdue':
        return 'bg-red-100 text-red-700'
      case 'draft':
        return 'bg-gray-100 text-gray-700'
    }
  }

  const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0)
  const pendingAmount = invoices.filter(i => i.status === 'pending').reduce((sum, i) => sum + i.amount, 0)
  const overdueAmount = invoices.filter(i => i.status === 'overdue').reduce((sum, i) => sum + i.amount, 0)

  const handleAddInvoice = () => {
    const invoice: Invoice = {
      id: String(invoices.length + 1),
      invoiceNumber: `INV-2024-${String(invoices.length + 1).padStart(3, '0')}`,
      clientName: newInvoice.clientName,
      caseTitle: newInvoice.caseTitle,
      amount: parseFloat(newInvoice.amount),
      status: 'draft',
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: newInvoice.dueDate,
      description: newInvoice.description
    }
    setInvoices([...invoices, invoice])
    setIsAddDialogOpen(false)
    setNewInvoice({
      clientName: '',
      caseTitle: '',
      amount: '',
      description: '',
      dueDate: ''
    })
  }

  const filterByStatus = (status?: Invoice['status']) => {
    if (!status) return filteredInvoices
    return filteredInvoices.filter(i => i.status === status)
  }

  const InvoiceList = ({ invoices: list }: { invoices: Invoice[] }) => (
    <div className="space-y-4">
      {list.map((invoice) => (
        <Card key={invoice.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold">{invoice.invoiceNumber}</h3>
                  <Badge className={getStatusColor(invoice.status)}>
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </Badge>
                </div>
                <p className="text-gray-600">{invoice.clientName}</p>
                <p className="text-sm text-gray-500">{invoice.caseTitle}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-[#2d6b7c]">
                  ${invoice.amount.toLocaleString()}
                </div>
                <p className="text-sm text-gray-500 mt-1">Due: {new Date(invoice.dueDate).toLocaleDateString()}</p>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">{invoice.description}</p>

            <div className="flex justify-between items-center pt-4 border-t">
              <div className="text-sm text-gray-500">
                Issued: {new Date(invoice.issueDate).toLocaleDateString()}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Eye size={14} className="mr-1" />
                  View
                </Button>
                <Button variant="outline" size="sm">
                  <Download size={14} className="mr-1" />
                  Download
                </Button>
                {invoice.status !== 'paid' && (
                  <Button size="sm" className="bg-[#2d6b7c] hover:bg-[#3d7b8c]">
                    <Send size={14} className="mr-1" />
                    Send
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      {list.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <FileText className="mx-auto h-12 w-12 mb-4 text-gray-400" />
          <p>No invoices found</p>
        </div>
      )}
    </div>
  )

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Billing & Invoices</h1>
        <p className="text-gray-600">Manage invoices and track payments</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-green-600">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Paid invoices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-blue-600">${pendingAmount.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting payment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Overdue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold text-red-600">${overdueAmount.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Past due date</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{invoices.length}</div>
            <p className="text-xs text-gray-500 mt-1">All time</p>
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
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#2d6b7c] hover:bg-[#3d7b8c]">
                  <Plus size={16} className="mr-2" />
                  Create Invoice
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Invoice</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Client Name</label>
                    <Input
                      value={newInvoice.clientName}
                      onChange={(e) => setNewInvoice({ ...newInvoice, clientName: e.target.value })}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Case Title</label>
                    <Input
                      value={newInvoice.caseTitle}
                      onChange={(e) => setNewInvoice({ ...newInvoice, caseTitle: e.target.value })}
                      placeholder="Contract Review"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Amount ($)</label>
                    <Input
                      type="number"
                      value={newInvoice.amount}
                      onChange={(e) => setNewInvoice({ ...newInvoice, amount: e.target.value })}
                      placeholder="1500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Due Date</label>
                    <Input
                      type="date"
                      value={newInvoice.dueDate}
                      onChange={(e) => setNewInvoice({ ...newInvoice, dueDate: e.target.value })}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <textarea
                      className="w-full px-3 py-2 border rounded-md"
                      rows={3}
                      value={newInvoice.description}
                      onChange={(e) => setNewInvoice({ ...newInvoice, description: e.target.value })}
                      placeholder="Legal services provided..."
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button 
                    className="bg-[#2d6b7c] hover:bg-[#3d7b8c]"
                    onClick={handleAddInvoice}
                  >
                    Create Invoice
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Tabs for filtering */}
        <Tabs defaultValue="all" className="p-6">
          <TabsList className="mb-6">
            <TabsTrigger value="all">All Invoices ({invoices.length})</TabsTrigger>
            <TabsTrigger value="paid">Paid ({invoices.filter(i => i.status === 'paid').length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({invoices.filter(i => i.status === 'pending').length})</TabsTrigger>
            <TabsTrigger value="overdue">Overdue ({invoices.filter(i => i.status === 'overdue').length})</TabsTrigger>
            <TabsTrigger value="draft">Drafts ({invoices.filter(i => i.status === 'draft').length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <InvoiceList invoices={filteredInvoices} />
          </TabsContent>

          <TabsContent value="paid">
            <InvoiceList invoices={filterByStatus('paid')} />
          </TabsContent>

          <TabsContent value="pending">
            <InvoiceList invoices={filterByStatus('pending')} />
          </TabsContent>

          <TabsContent value="overdue">
            <InvoiceList invoices={filterByStatus('overdue')} />
          </TabsContent>

          <TabsContent value="draft">
            <InvoiceList invoices={filterByStatus('draft')} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}