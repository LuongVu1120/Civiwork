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
import { formatCurrency, getExpenseTypeLabel } from '@/lib/utils'
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Upload,
  Receipt,
  TrendingDown,
  Building2
} from 'lucide-react'
import { Expense, Project } from '@/types'

// Mock data
const mockProjects: Project[] = [
  { id: '1', name: 'Dự án xây dựng nhà máy ABC', location: 'Quận 7, TP.HCM', contract_value: 5000000000, start_date: '2024-01-15', end_date: '2024-12-31', created_at: '2024-01-10T08:00:00Z' },
  { id: '2', name: 'Sửa chữa đường cao tốc', location: 'Bình Dương', contract_value: 3000000000, start_date: '2024-03-01', end_date: '2024-10-31', created_at: '2024-02-15T08:00:00Z' }
]

const mockExpenses: Expense[] = [
  {
    id: '1',
    project_id: '1',
    stage_id: '1-1',
    type: 'MATERIAL',
    amount: 25000000,
    vendor: 'Công ty Vật tư ABC',
    invoice_url: '/invoices/invoice-001.pdf',
    created_by: 'admin',
    created_at: '2024-10-01T08:00:00Z'
  },
  {
    id: '2',
    project_id: '1',
    stage_id: '1-2',
    type: 'FOOD',
    amount: 8000000,
    vendor: 'Nhà hàng XYZ',
    invoice_url: '',
    created_by: 'admin',
    created_at: '2024-10-02T08:00:00Z'
  },
  {
    id: '3',
    project_id: '2',
    type: 'SUBCONTRACT',
    amount: 50000000,
    vendor: 'Công ty Xây dựng DEF',
    invoice_url: '/invoices/invoice-002.pdf',
    created_by: 'admin',
    created_at: '2024-10-03T08:00:00Z'
  },
  {
    id: '4',
    project_id: '1',
    type: 'MISC',
    amount: 3000000,
    vendor: 'Cửa hàng tạp hóa',
    invoice_url: '',
    created_by: 'admin',
    created_at: '2024-10-04T08:00:00Z'
  }
]

const getExpenseTypeColor = (type: string) => {
  switch (type) {
    case 'LABOR':
      return 'default'
    case 'FOOD':
      return 'secondary'
    case 'MATERIAL':
      return 'outline'
    case 'SUBCONTRACT':
      return 'destructive'
    case 'MISC':
      return 'warning'
    default:
      return 'secondary'
  }
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedProject, setSelectedProject] = useState('all')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.vendor?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getExpenseTypeLabel(expense.type).toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'all' || expense.type === selectedType
    const matchesProject = selectedProject === 'all' || expense.project_id === selectedProject
    
    return matchesSearch && matchesType && matchesProject
  })

  const handleDeleteExpense = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa chi phí này?')) {
      setExpenses(expenses.filter(exp => exp.id !== id))
    }
  }

  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const expensesByType = expenses.reduce((acc, expense) => {
    acc[expense.type] = (acc[expense.type] || 0) + expense.amount
    return acc
  }, {} as Record<string, number>)

  return (
    <DashboardLayout 
      title="Quản lý thu chi" 
      description="Quản lý các khoản thu chi và hóa đơn"
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Tìm kiếm chi phí..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <select 
              value={selectedType} 
              onChange={(e) => setSelectedType(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="all">Tất cả loại</option>
              <option value="LABOR">Lương</option>
              <option value="FOOD">Ăn uống</option>
              <option value="MATERIAL">Vật tư</option>
              <option value="SUBCONTRACT">Thuê ngoài</option>
              <option value="MISC">Phát sinh</option>
            </select>
            <select 
              value={selectedProject} 
              onChange={(e) => setSelectedProject(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="all">Tất cả dự án</option>
              {mockProjects.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Thêm chi phí
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Tổng chi phí</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{formatCurrency(totalExpenses)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Vật tư</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {formatCurrency(expensesByType.MATERIAL || 0)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Thuê ngoài</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {formatCurrency(expensesByType.SUBCONTRACT || 0)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Ăn uống</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(expensesByType.FOOD || 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Expenses Table */}
        <Card>
          <CardHeader>
            <CardTitle>Danh sách chi phí</CardTitle>
            <CardDescription>
              Quản lý tất cả các khoản chi phí và hóa đơn
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Loại chi phí</TableHead>
                  <TableHead>Dự án</TableHead>
                  <TableHead>Nhà cung cấp</TableHead>
                  <TableHead>Số tiền</TableHead>
                  <TableHead>Hóa đơn</TableHead>
                  <TableHead>Ngày tạo</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredExpenses.map((expense) => {
                  const project = mockProjects.find(p => p.id === expense.project_id)
                  return (
                    <TableRow key={expense.id}>
                      <TableCell>
                        <Badge variant={getExpenseTypeColor(expense.type) as any}>
                          {getExpenseTypeLabel(expense.type)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Building2 className="h-4 w-4 mr-2 text-gray-400" />
                          {project?.name || 'Dự án không xác định'}
                        </div>
                      </TableCell>
                      <TableCell>{expense.vendor || '-'}</TableCell>
                      <TableCell className="font-medium text-red-600">
                        {formatCurrency(expense.amount)}
                      </TableCell>
                      <TableCell>
                        {expense.invoice_url ? (
                          <Button variant="outline" size="sm">
                            <Receipt className="h-4 w-4 mr-1" />
                            Xem hóa đơn
                          </Button>
                        ) : (
                          <span className="text-gray-400">Chưa có</span>
                        )}
                      </TableCell>
                      <TableCell>{new Date(expense.created_at).toLocaleDateString('vi-VN')}</TableCell>
                      <TableCell>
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
                            onClick={() => handleDeleteExpense(expense.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Create Expense Modal - Placeholder */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl">
              <CardHeader>
                <CardTitle>Thêm chi phí mới</CardTitle>
                <CardDescription>
                  Nhập thông tin chi phí và upload hóa đơn (nếu có)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Loại chi phí</label>
                    <select className="w-full p-2 border rounded-md mt-1">
                      <option value="LABOR">Lương</option>
                      <option value="FOOD">Ăn uống</option>
                      <option value="MATERIAL">Vật tư</option>
                      <option value="SUBCONTRACT">Thuê ngoài</option>
                      <option value="MISC">Phát sinh</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Dự án</label>
                    <select className="w-full p-2 border rounded-md mt-1">
                      {mockProjects.map(project => (
                        <option key={project.id} value={project.id}>
                          {project.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Nhà cung cấp</label>
                  <Input placeholder="Tên nhà cung cấp" />
                </div>
                <div>
                  <label className="text-sm font-medium">Số tiền (VNĐ)</label>
                  <Input type="number" placeholder="1000000" />
                </div>
                <div>
                  <label className="text-sm font-medium">Hóa đơn</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">Kéo thả file hoặc click để chọn</p>
                    <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG (tối đa 10MB)</p>
                  </div>
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                    Hủy
                  </Button>
                  <Button onClick={() => setIsCreateModalOpen(false)}>
                    Thêm chi phí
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
