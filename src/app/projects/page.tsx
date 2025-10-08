'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { formatCurrency } from '@/lib/utils'
import { Plus, Search, Edit, Trash2, Eye, Calendar, MapPin } from 'lucide-react'
import { Project, ProjectStage } from '@/types'

// Mock data
const mockProjects: (Project & { stages: ProjectStage[] })[] = [
  {
    id: '1',
    name: 'Dự án xây dựng nhà máy ABC',
    location: 'Quận 7, TP.HCM',
    contract_value: 5000000000,
    start_date: '2024-01-15',
    end_date: '2024-12-31',
    created_at: '2024-01-10T08:00:00Z',
    stages: [
      {
        id: '1-1',
        project_id: '1',
        name: 'Khởi công',
        target_percent: 20,
        amount: 1000000000,
        status: 'COMPLETED',
        created_at: '2024-01-10T08:00:00Z'
      },
      {
        id: '1-2',
        project_id: '1',
        name: 'Hoàn thiện móng',
        target_percent: 40,
        amount: 2000000000,
        status: 'IN_PROGRESS',
        created_at: '2024-01-10T08:00:00Z'
      },
      {
        id: '1-3',
        project_id: '1',
        name: 'Hoàn thiện thô',
        target_percent: 70,
        amount: 1500000000,
        status: 'PENDING',
        created_at: '2024-01-10T08:00:00Z'
      },
      {
        id: '1-4',
        project_id: '1',
        name: 'Hoàn thiện',
        target_percent: 100,
        amount: 500000000,
        status: 'PENDING',
        created_at: '2024-01-10T08:00:00Z'
      }
    ]
  },
  {
    id: '2',
    name: 'Sửa chữa đường cao tốc',
    location: 'Bình Dương',
    contract_value: 3000000000,
    start_date: '2024-03-01',
    end_date: '2024-10-31',
    created_at: '2024-02-15T08:00:00Z',
    stages: [
      {
        id: '2-1',
        project_id: '2',
        name: 'Chuẩn bị mặt bằng',
        target_percent: 30,
        amount: 900000000,
        status: 'COMPLETED',
        created_at: '2024-02-15T08:00:00Z'
      },
      {
        id: '2-2',
        project_id: '2',
        name: 'Thi công đường',
        target_percent: 80,
        amount: 1800000000,
        status: 'IN_PROGRESS',
        created_at: '2024-02-15T08:00:00Z'
      },
      {
        id: '2-3',
        project_id: '2',
        name: 'Hoàn thiện',
        target_percent: 100,
        amount: 300000000,
        status: 'PENDING',
        created_at: '2024-02-15T08:00:00Z'
      }
    ]
  },
  {
    id: '3',
    name: 'Xây dựng chung cư XYZ',
    location: 'Quận 2, TP.HCM',
    contract_value: 8000000000,
    start_date: '2024-06-01',
    end_date: '2025-12-31',
    created_at: '2024-05-20T08:00:00Z',
    stages: [
      {
        id: '3-1',
        project_id: '3',
        name: 'Khởi công',
        target_percent: 10,
        amount: 800000000,
        status: 'PENDING',
        created_at: '2024-05-20T08:00:00Z'
      }
    ]
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'COMPLETED':
      return 'success'
    case 'IN_PROGRESS':
      return 'default'
    case 'PENDING':
      return 'secondary'
    case 'CANCELLED':
      return 'destructive'
    default:
      return 'secondary'
  }
}

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'COMPLETED':
      return 'Hoàn thành'
    case 'IN_PROGRESS':
      return 'Đang thực hiện'
    case 'PENDING':
      return 'Chờ thực hiện'
    case 'CANCELLED':
      return 'Đã hủy'
    default:
      return status
  }
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState(mockProjects)
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.location?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDeleteProject = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa dự án này?')) {
      setProjects(projects.filter(proj => proj.id !== id))
    }
  }

  return (
    <DashboardLayout 
      title="Quản lý dự án" 
      description="Quản lý thông tin dự án và các giai đoạn (milestones)"
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Tìm kiếm dự án..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
          </div>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Thêm dự án
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Tổng dự án</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{projects.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Đang thực hiện</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {projects.filter(proj => 
                  proj.stages.some(stage => stage.status === 'IN_PROGRESS')
                ).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Hoàn thành</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {projects.filter(proj => 
                  proj.stages.every(stage => stage.status === 'COMPLETED')
                ).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Tổng giá trị</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(projects.reduce((sum, proj) => sum + (proj.contract_value || 0), 0))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects Table */}
        <Card>
          <CardHeader>
            <CardTitle>Danh sách dự án</CardTitle>
            <CardDescription>
              Quản lý thông tin chi tiết của tất cả dự án và giai đoạn
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {filteredProjects.map((project) => (
                <div key={project.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{project.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {project.location}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {project.start_date} - {project.end_date}
                        </div>
                        <div className="font-medium">
                          {formatCurrency(project.contract_value || 0)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* Project Stages */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-700">Giai đoạn dự án:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {project.stages.map((stage) => (
                        <div key={stage.id} className="border rounded p-3 bg-gray-50">
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="font-medium text-sm">{stage.name}</h5>
                            <Badge variant={getStatusColor(stage.status) as any}>
                              {getStatusLabel(stage.status)}
                            </Badge>
                          </div>
                          <div className="text-xs text-gray-600 space-y-1">
                            <div>Mục tiêu: {stage.target_percent}%</div>
                            <div>Giá trị: {formatCurrency(stage.amount || 0)}</div>
                          </div>
                          {stage.target_percent && (
                            <div className="mt-2">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${
                                    stage.status === 'COMPLETED' ? 'bg-green-500' :
                                    stage.status === 'IN_PROGRESS' ? 'bg-blue-500' :
                                    'bg-gray-300'
                                  }`}
                                  style={{ width: `${stage.target_percent}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Create Project Modal - Placeholder */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Thêm dự án mới</CardTitle>
                <CardDescription>
                  Nhập thông tin chi tiết của dự án và các giai đoạn
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Tên dự án</label>
                    <Input placeholder="Nhập tên dự án" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Địa điểm</label>
                    <Input placeholder="Nhập địa điểm" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Giá trị hợp đồng (VNĐ)</label>
                    <Input type="number" placeholder="5000000000" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Ngày bắt đầu</label>
                    <Input type="date" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Ngày kết thúc</label>
                  <Input type="date" />
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="text-sm font-medium mb-3">Giai đoạn dự án</h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-4 gap-2 items-end">
                      <div>
                        <label className="text-xs">Tên giai đoạn</label>
                        <Input placeholder="Khởi công" />
                      </div>
                      <div>
                        <label className="text-xs">Mục tiêu (%)</label>
                        <Input type="number" placeholder="20" />
                      </div>
                      <div>
                        <label className="text-xs">Giá trị (VNĐ)</label>
                        <Input type="number" placeholder="1000000000" />
                      </div>
                      <Button variant="outline" size="sm">Xóa</Button>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      + Thêm giai đoạn
                    </Button>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                    Hủy
                  </Button>
                  <Button onClick={() => setIsCreateModalOpen(false)}>
                    Tạo dự án
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
