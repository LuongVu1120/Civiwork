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
import { formatDate, getAttendanceTypeLabel, getMealTypeLabel } from '@/lib/utils'
import { 
  Calendar, 
  Upload, 
  Save, 
  Users, 
  Camera,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react'
import { Attendance, Employee, Project } from '@/types'

// Mock data
const mockEmployees: Employee[] = [
  { id: '1', name: 'Nguyễn Văn A', role_type: 'FOREMAN', daily_rate: 500000, monthly_responsibility_allowance: 1500000, phone: '0901234567', created_at: '2024-01-15T08:00:00Z' },
  { id: '2', name: 'Trần Thị B', role_type: 'WORKER', daily_rate: 350000, monthly_responsibility_allowance: 0, phone: '0901234568', created_at: '2024-01-20T08:00:00Z' },
  { id: '3', name: 'Lê Văn C', role_type: 'ASSISTANT', daily_rate: 280000, monthly_responsibility_allowance: 0, phone: '0901234569', created_at: '2024-02-01T08:00:00Z' },
  { id: '4', name: 'Phạm Thị D', role_type: 'WORKER', daily_rate: 380000, monthly_responsibility_allowance: 0, phone: '0901234570', created_at: '2024-02-10T08:00:00Z' },
  { id: '5', name: 'Hoàng Văn E', role_type: 'ASSISTANT', daily_rate: 300000, monthly_responsibility_allowance: 0, phone: '0901234571', created_at: '2024-02-15T08:00:00Z' }
]

const mockProjects: Project[] = [
  { id: '1', name: 'Dự án xây dựng nhà máy ABC', location: 'Quận 7, TP.HCM', contract_value: 5000000000, start_date: '2024-01-15', end_date: '2024-12-31', created_at: '2024-01-10T08:00:00Z' },
  { id: '2', name: 'Sửa chữa đường cao tốc', location: 'Bình Dương', contract_value: 3000000000, start_date: '2024-03-01', end_date: '2024-10-31', created_at: '2024-02-15T08:00:00Z' }
]

const mockAttendance: Attendance[] = [
  {
    id: '1',
    project_id: '1',
    employee_id: '1',
    date: '2024-10-06',
    attendance_type: 'FULL',
    meal_type: 'FULL',
    proof_url: '',
    note: '',
    created_by: 'admin',
    created_at: '2024-10-06T08:00:00Z'
  },
  {
    id: '2',
    project_id: '1',
    employee_id: '2',
    date: '2024-10-06',
    attendance_type: 'HALF',
    meal_type: 'HALF',
    proof_url: '',
    note: 'Đi muộn',
    created_by: 'admin',
    created_at: '2024-10-06T08:00:00Z'
  }
]

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedProject, setSelectedProject] = useState('1')
  const [attendanceData, setAttendanceData] = useState<Record<string, { attendance_type: string, meal_type: string, note: string }>>({})
  const [isBulkMode, setIsBulkMode] = useState(false)
  const [bulkAttendanceType, setBulkAttendanceType] = useState<'FULL' | 'HALF' | 'NONE'>('FULL')
  const [bulkMealType, setBulkMealType] = useState<'FULL' | 'HALF' | 'NONE'>('FULL')

  const selectedProjectData = mockProjects.find(p => p.id === selectedProject)
  const existingAttendance = mockAttendance.filter(a => 
    a.date === selectedDate && a.project_id === selectedProject
  )

  const handleAttendanceChange = (employeeId: string, field: string, value: string) => {
    setAttendanceData(prev => ({
      ...prev,
      [employeeId]: {
        ...prev[employeeId],
        [field]: value
      }
    }))
  }

  const handleBulkApply = () => {
    const newData: Record<string, { attendance_type: string, meal_type: string, note: string }> = {}
    mockEmployees.forEach(employee => {
      newData[employee.id] = {
        attendance_type: bulkAttendanceType,
        meal_type: bulkMealType,
        note: ''
      }
    })
    setAttendanceData(newData)
  }

  const handleSave = () => {
    // Save attendance data
    console.log('Saving attendance:', attendanceData)
    alert('Đã lưu chấm công thành công!')
  }

  const getAttendanceIcon = (type: string) => {
    switch (type) {
      case 'FULL':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'HALF':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'NONE':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  return (
    <DashboardLayout 
      title="Chấm công" 
      description="Quản lý chấm công hàng ngày cho nhân viên"
    >
      <div className="space-y-6">
        {/* Header Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Chấm công hàng ngày
            </CardTitle>
            <CardDescription>
              Chọn dự án và ngày để chấm công cho nhân viên
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium">Dự án</label>
                <select 
                  value={selectedProject} 
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full p-2 border rounded-md mt-1"
                >
                  {mockProjects.map(project => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Ngày</label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex items-end">
                <Button 
                  onClick={() => setIsBulkMode(!isBulkMode)}
                  variant={isBulkMode ? "default" : "outline"}
                  className="w-full"
                >
                  <Users className="h-4 w-4 mr-2" />
                  {isBulkMode ? 'Tắt' : 'Bật'} chế độ hàng loạt
                </Button>
              </div>
              <div className="flex items-end">
                <Button onClick={handleSave} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  Lưu chấm công
                </Button>
              </div>
            </div>

            {/* Bulk Controls */}
            {isBulkMode && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <h4 className="text-sm font-medium mb-3">Thiết lập hàng loạt</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Loại chấm công</label>
                    <select 
                      value={bulkAttendanceType}
                      onChange={(e) => setBulkAttendanceType(e.target.value as any)}
                      className="w-full p-2 border rounded-md mt-1"
                    >
                      <option value="FULL">Cả ngày</option>
                      <option value="HALF">Nửa ngày</option>
                      <option value="NONE">Nghỉ</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Loại ăn uống</label>
                    <select 
                      value={bulkMealType}
                      onChange={(e) => setBulkMealType(e.target.value as any)}
                      className="w-full p-2 border rounded-md mt-1"
                    >
                      <option value="FULL">Có ăn</option>
                      <option value="HALF">Nửa phần</option>
                      <option value="NONE">Không ăn</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <Button onClick={handleBulkApply} variant="outline" className="w-full">
                      Áp dụng cho tất cả
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Project Info */}
        {selectedProjectData && (
          <Card>
            <CardHeader>
              <CardTitle>Thông tin dự án</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h3 className="font-semibold">{selectedProjectData.name}</h3>
                  <p className="text-sm text-gray-600">{selectedProjectData.location}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Ngày đã chấm:</p>
                  <p className="font-medium">{existingAttendance.length} / {mockEmployees.length} nhân viên</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Trạng thái:</p>
                  <Badge variant={existingAttendance.length === mockEmployees.length ? 'success' : 'secondary'}>
                    {existingAttendance.length === mockEmployees.length ? 'Hoàn thành' : 'Chưa hoàn thành'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Attendance Table */}
        <Card>
          <CardHeader>
            <CardTitle>Danh sách nhân viên - {formatDate(selectedDate)}</CardTitle>
            <CardDescription>
              Chấm công cho nhân viên trong dự án {selectedProjectData?.name}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tên nhân viên</TableHead>
                  <TableHead>Vai trò</TableHead>
                  <TableHead>Chấm công</TableHead>
                  <TableHead>Ăn uống</TableHead>
                  <TableHead>Ghi chú</TableHead>
                  <TableHead>Chứng từ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockEmployees.map((employee) => {
                  const existing = existingAttendance.find(a => a.employee_id === employee.id)
                  const current = attendanceData[employee.id] || existing
                  
                  return (
                    <TableRow key={employee.id}>
                      <TableCell className="font-medium">{employee.name}</TableCell>
                      <TableCell>
                        <Badge variant={employee.role_type === 'FOREMAN' ? 'default' : 'secondary'}>
                          {employee.role_type === 'FOREMAN' ? 'Đội trưởng' : 
                           employee.role_type === 'WORKER' ? 'Thợ chính' :
                           employee.role_type === 'ASSISTANT' ? 'Thợ phụ' : 'Thuê ngoài'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {current && getAttendanceIcon(current.attendance_type)}
                          <select
                            value={current?.attendance_type || 'NONE'}
                            onChange={(e) => handleAttendanceChange(employee.id, 'attendance_type', e.target.value)}
                            className="p-1 border rounded text-sm"
                          >
                            <option value="FULL">Cả ngày</option>
                            <option value="HALF">Nửa ngày</option>
                            <option value="NONE">Nghỉ</option>
                          </select>
                        </div>
                      </TableCell>
                      <TableCell>
                        <select
                          value={current?.meal_type || 'NONE'}
                          onChange={(e) => handleAttendanceChange(employee.id, 'meal_type', e.target.value)}
                          className="p-1 border rounded text-sm"
                        >
                          <option value="FULL">Có ăn</option>
                          <option value="HALF">Nửa phần</option>
                          <option value="NONE">Không ăn</option>
                        </select>
                      </TableCell>
                      <TableCell>
                        <Input
                          placeholder="Ghi chú..."
                          value={current?.note || ''}
                          onChange={(e) => handleAttendanceChange(employee.id, 'note', e.target.value)}
                          className="text-sm"
                        />
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          <Camera className="h-4 w-4 mr-1" />
                          <Upload className="h-3 w-3" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Existing Attendance Summary */}
        {existingAttendance.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Đã chấm công ({existingAttendance.length} nhân viên)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {existingAttendance.map((attendance) => {
                  const employee = mockEmployees.find(emp => emp.id === attendance.employee_id)
                  return (
                    <div key={attendance.id} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-3">
                        {getAttendanceIcon(attendance.attendance_type)}
                        <div>
                          <p className="font-medium">{employee?.name}</p>
                          <p className="text-sm text-gray-600">
                            {getAttendanceTypeLabel(attendance.attendance_type)} - {getMealTypeLabel(attendance.meal_type)}
                          </p>
                        </div>
                      </div>
                      {attendance.note && (
                        <p className="text-sm text-gray-500">{attendance.note}</p>
                      )}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
