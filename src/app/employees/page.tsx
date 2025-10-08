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
import { formatCurrency, getRoleTypeLabel } from '@/lib/utils'
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react'
import { Employee, CreateEmployeeForm } from '@/types'

// Mock data - sẽ được thay thế bằng API calls
const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    role_type: 'FOREMAN',
    daily_rate: 500000,
    monthly_responsibility_allowance: 1500000,
    phone: '0901234567',
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: '2',
    name: 'Trần Thị B',
    role_type: 'WORKER',
    daily_rate: 350000,
    monthly_responsibility_allowance: 0,
    phone: '0901234568',
    created_at: '2024-01-20T08:00:00Z'
  },
  {
    id: '3',
    name: 'Lê Văn C',
    role_type: 'ASSISTANT',
    daily_rate: 280000,
    monthly_responsibility_allowance: 0,
    phone: '0901234569',
    created_at: '2024-02-01T08:00:00Z'
  },
  {
    id: '4',
    name: 'Phạm Thị D',
    role_type: 'FOREMAN',
    daily_rate: 450000,
    monthly_responsibility_allowance: 1500000,
    phone: '0901234570',
    created_at: '2024-02-10T08:00:00Z'
  },
  {
    id: '5',
    name: 'Hoàng Văn E',
    role_type: 'EXTERNAL',
    daily_rate: 400000,
    monthly_responsibility_allowance: 0,
    phone: '0901234571',
    created_at: '2024-02-15T08:00:00Z'
  }
]

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees)
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role_type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDeleteEmployee = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa nhân viên này?')) {
      setEmployees(employees.filter(emp => emp.id !== id))
    }
  }

  return (
    <DashboardLayout 
      title="Quản lý nhân viên" 
      description="Quản lý thông tin nhân viên, vai trò và mức lương"
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Tìm kiếm nhân viên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
          </div>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Thêm nhân viên
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Tổng nhân viên</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{employees.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Đội trưởng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {employees.filter(emp => emp.role_type === 'FOREMAN').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Thợ chính</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {employees.filter(emp => emp.role_type === 'WORKER').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Thợ phụ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {employees.filter(emp => emp.role_type === 'ASSISTANT').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Employees Table */}
        <Card>
          <CardHeader>
            <CardTitle>Danh sách nhân viên</CardTitle>
            <CardDescription>
              Quản lý thông tin chi tiết của tất cả nhân viên
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tên nhân viên</TableHead>
                  <TableHead>Vai trò</TableHead>
                  <TableHead>Lương/ngày</TableHead>
                  <TableHead>Phụ cấp trách nhiệm</TableHead>
                  <TableHead>Số điện thoại</TableHead>
                  <TableHead>Ngày tạo</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell className="font-medium">{employee.name}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          employee.role_type === 'FOREMAN' ? 'default' :
                          employee.role_type === 'WORKER' ? 'secondary' :
                          employee.role_type === 'ASSISTANT' ? 'outline' :
                          'destructive'
                        }
                      >
                        {getRoleTypeLabel(employee.role_type)}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatCurrency(employee.daily_rate)}</TableCell>
                    <TableCell>
                      {employee.monthly_responsibility_allowance > 0 
                        ? formatCurrency(employee.monthly_responsibility_allowance)
                        : '-'
                      }
                    </TableCell>
                    <TableCell>{employee.phone || '-'}</TableCell>
                    <TableCell>{new Date(employee.created_at).toLocaleDateString('vi-VN')}</TableCell>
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
                          onClick={() => handleDeleteEmployee(employee.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Create Employee Modal - Placeholder */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Thêm nhân viên mới</CardTitle>
                <CardDescription>
                  Nhập thông tin chi tiết của nhân viên
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Tên nhân viên</label>
                  <Input placeholder="Nhập tên nhân viên" />
                </div>
                <div>
                  <label className="text-sm font-medium">Vai trò</label>
                  <select className="w-full p-2 border rounded-md">
                    <option value="FOREMAN">Đội trưởng</option>
                    <option value="WORKER">Thợ chính</option>
                    <option value="ASSISTANT">Thợ phụ</option>
                    <option value="EXTERNAL">Thuê ngoài</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Lương/ngày (VNĐ)</label>
                  <Input type="number" placeholder="500000" />
                </div>
                <div>
                  <label className="text-sm font-medium">Phụ cấp trách nhiệm/tháng (VNĐ)</label>
                  <Input type="number" placeholder="1500000" />
                </div>
                <div>
                  <label className="text-sm font-medium">Số điện thoại</label>
                  <Input placeholder="0901234567" />
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                    Hủy
                  </Button>
                  <Button onClick={() => setIsCreateModalOpen(false)}>
                    Thêm nhân viên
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
