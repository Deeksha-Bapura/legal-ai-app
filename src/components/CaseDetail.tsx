import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { ChevronRight, Upload, FileText, Sparkles } from 'lucide-react'
import { AIAssistant } from './AIAssistant'

interface CaseDetailProps {
  caseId: string | null
}

export function CaseDetail({ caseId }: CaseDetailProps) {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles([...uploadedFiles, ...Array.from(e.target.files)])
    }
  }

  if (!caseId) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <Briefcase className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Case Selected</h3>
          <p className="text-gray-500">Select a case from the dashboard to view details</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b px-8 py-4">
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <span>All Cases</span>
          <ChevronRight size={16} className="mx-2" />
          <span className="text-gray-900 font-medium">Johnson Insurance Case</span>
        </div>

        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Johnson Insurance Case</h1>
            <p className="text-sm text-gray-600">Case ID: #{caseId}</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#2d6b7c] text-white rounded-lg text-sm hover:bg-[#3d7b8c] transition-colors">
            <Upload size={16} />
            Upload case files
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex">
        <div className="flex-1 overflow-auto p-8">
          <Tabs defaultValue="information" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="information">Case Information</TabsTrigger>
              <TabsTrigger value="associate">Associate Person</TabsTrigger>
              <TabsTrigger value="billing">Billing Preference</TabsTrigger>
              <TabsTrigger value="progress">Case Progress</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
            </TabsList>

            <TabsContent value="information" className="space-y-6">
              <div className="flex gap-2 mb-4">
                <Badge className="bg-amber-100 text-amber-700">Insurance Case</Badge>
                <Badge className="bg-red-100 text-red-700">High Priority</Badge>
                <Badge className="bg-blue-100 text-blue-700">Frequent Hearing</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg mb-4">Case Details</h3>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="font-medium text-amber-600">In progress</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Priority</p>
                    <p className="font-medium text-red-600">High</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Assigned to</p>
                    <p className="font-medium">Ananya Vashist</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Case Type</p>
                    <p className="font-medium">Injury Case</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Hearing</p>
                    <p className="font-medium">2 Hearing</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Court Assigned</p>
                    <p className="font-medium">Delhi Court</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Case File created</p>
                    <p className="font-medium">15th May 2025</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Case Stage</p>
                    <p className="font-medium text-green-600">Preliminary Stage</p>
                  </div>
                </Card>

                <div className="space-y-6">
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Case Description</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                    </p>
                  </Card>

                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Similar Cases</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="border rounded-lg p-3 hover:border-[#2d6b7c] cursor-pointer transition-colors">
                          <FileText size={32} className="text-gray-400 mb-2" />
                          <p className="text-xs text-gray-600 line-clamp-2">Similar case document {i}</p>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="documents" className="space-y-6">
              <div className="border-2 border-dashed rounded-lg p-12 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-lg font-medium mb-2">Click to upload documents</p>
                <p className="text-sm text-gray-500 mb-4">Drop any PDF, PNG, JPG (max. 50mb)</p>
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  accept=".pdf,.png,.jpg,.jpeg"
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#2d6b7c] text-white rounded-lg text-sm hover:bg-[#3d7b8c] cursor-pointer transition-colors"
                >
                  <Upload size={16} />
                  Choose Files
                </label>
              </div>

              {uploadedFiles.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-4">Files ({uploadedFiles.length})</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {uploadedFiles.map((file, idx) => (
                      <Card key={idx} className="p-4 hover:shadow-md transition-shadow">
                        <FileText className="h-8 w-8 text-gray-400 mb-2" />
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="associate">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Associated Persons</h3>
                <p className="text-gray-500">Associate person management coming soon...</p>
              </Card>
            </TabsContent>

            <TabsContent value="billing">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Billing Preferences</h3>
                <p className="text-gray-500">Billing preferences coming soon...</p>
              </Card>
            </TabsContent>

            <TabsContent value="progress">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Case Progress</h3>
                <p className="text-gray-500">Case progress tracking coming soon...</p>
              </Card>
            </TabsContent>

            <TabsContent value="invoices">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Invoices</h3>
                <p className="text-gray-500">Invoice management coming soon...</p>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <AIAssistant uploadedFiles={uploadedFiles} />
      </div>
    </div>
  )
}

function Briefcase(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}
