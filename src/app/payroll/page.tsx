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
import { 
  formatCurrency, 
  calculateEffectiveDays, 
  calculateResponsibilityAllowance,
  calculateAllowanceAllocation 
} from '@/lib/utils'
import { 
  Calculator, 
  Download, 
  Eye, 
  Plus,
  DollarSign,
  Users,
  TrendingUp
} from 'lucide-react'
import { Employee, Payroll, PayrollItem, Project } from '@/types'

// Mock data
const mockEmployees: Employee[] = [
  { id: '1', name: 'Nguyễn Văn A', role_type: 'FOREMAN', daily_rate: 500000, monthly_responsibility_allowance: 1500000, phone: '0901234567', created_at: '2024-01-15T08:00:00Z' },
  { id: '2', name: 'Trần Thị B', role_type: 'WORKER', daily_rate: 350000, monthly_responsibility_allowance: 0, phone: '0901234568', created_at: '2024-01-20T08:00:00Z' },
  { id: '3', name: 'Lê Văn C', role_type: 'ASSISTANT', daily_rate: 280000, monthly_responsibility_allowance: 0, phone: '0901234569', created_at: '2024-02-01T08:00:00Z' },
  { id: '4', name: 'Phạm Thị D', role_type: 'FOREMAN', daily_rate: 450000, monthly_responsibility_allowance: 1500000, phone: '0901234570', created_at: '2024-02-10T08:00:00Z' },
  { id: '5', name: 'Hoàng Văn E', role_type: 'WORKER', daily_rate: 380000, monthly_responsibility_allowance: 0, phone: '0901234571', created_at: '2024-02-15T08:00:00Z' }
]

const mockProjects: Project[] = [
  { id: '1', name: 'Dự án xây dựng nhà máy ABC', location: 'Quận 7, TP.HCM', contract_value: 5000000000, start_date: '2024-01-15', end_date: '2024-12-31', created_at: '2024-01-10T08:00:00Z' },
  { id: '2', name: 'Sửa chữa đường cao tốc', location: 'Bình Dương', contract_value: 3000000000, start_date: '2024-03-01', end_date: '2024-10-31', created_at: '2024-02-15T08:00:00Z' }
]

// Mock attendance data for October 2024
const mockAttendance = [
  // Project 1 attendance
  { employee_id: '1', project_id: '1', date: '2024-10-01', attendance_type: 'FULL', meal_type: 'FULL' },
  { employee_id: '1', project_id: '1', date: '2024-10-02', attendance_type: 'FULL', meal_type: 'FULL' },
  { employee_id: '1', project_id: '2', date: '2024-10-03', attendance_type: 'FULL', meal_type: 'FULL' },
  { employee_id: '1', project_id: '2', date: '2024-10-04', attendance_type: 'HALF', meal_type: 'HALF' },
  // ... more attendance data
  { employee_id: '2', project_id: '1', date: '2024-10-01', attendance_type: 'FULL', meal_type: 'FULL' },
  { employee_id: '2', project_id: '1', date: '2024-10-02', attendance_type: 'FULL', meal_type: 'FULL' },
  { employee_id: '3', project_id: '1', date: '2024-10-01', attendance_type: 'FULL', meal_type: 'NONE' },
  { employee_id: '4', project_id: '2', date: '2024-10-01', attendance_type: 'FULL', meal_type: 'FULL' },
  { employee_id: '5', project_id: '1', date: '2024-10-01', attendance_type: 'HALF', meal_type: 'HALF' }
]

// Mock payroll data
const mockPayrolls: Payroll[] = [
  {
    id: '1',
    project_id: undefined, // Cross-project payroll
    period_start: '2024-10-01',
    period_end: '2024-10-31',
    generated_by: 'admin',
    total_amount: 12500000,
    created_at: '2024-11-01T08:00:00Z'
  }
]

const mockPayrollItems: PayrollItem[] = [
  {
    id: '1',
    payroll_id: '1',
    employee_id: '1',
    days_full: 20,
    days_half: 2,
    base_pay: 10500000,
    meal_pay: 1600000,
    responsibility_allowance_allocated: 1000000,
    other_allowances: 0,
    total: 13100000
  },
  {
    id: '2',
    payroll_id: '1',
    employee_id: '2',
    days_full: 22,
    days_half: 0,
    base_pay: 7700000,
    meal_pay: 1760000,
    responsibility_allowance_allocated: 0,
    other_allowances: 0,
    total: 9460000
  }
]

export default function PayrollPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('2024-10')
  const [selectedProject, setSelectedProject] = useState('all')
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false)
  const [generatedPayroll, setGeneratedPayroll] = useState<PayrollItem[]>([])

  // Calculate payroll based on attendance data
  const calculatePayroll = (periodStart: string, periodEnd: string, projectId?: string) => {
    const totalDaysInPeriod = 31 // October has 31 days, no holidays in this example
    const mealAmountFull = 80000 // 80,000 VND per full meal
    const mealAmountHalf = 40000 // 40,000 VND per half meal

    const payrollItems: PayrollItem[] = []

    mockEmployees.forEach(employee => {
      // Filter attendance for this employee in the period
      const employeeAttendance = mockAttendance.filter(a => 
        a.employee_id === employee.id &&
        a.date >= periodStart &&
        a.date <= periodEnd &&
        (!projectId || projectId === 'all' || a.project_id === projectId)
      )

      // Calculate days by project
      const projectDays: Record<string, { full: number, half: number }> = {}
      employeeAttendance.forEach(attendance => {
        if (!projectDays[attendance.project_id]) {
          projectDays[attendance.project_id] = { full: 0, half: 0 }
        }
        if (attendance.attendance_type === 'FULL') {
          projectDays[attendance.project_id].full++
        } else if (attendance.attendance_type === 'HALF') {
          projectDays[attendance.project_id].half++
        }
      })

      // Calculate total effective days
      const totalDaysFull = Object.values(projectDays).reduce((sum, days) => sum + days.full, 0)
      const totalDaysHalf = Object.values(projectDays).reduce((sum, days) => sum + days.half, 0)
      const totalEffectiveDays = calculateEffectiveDays(totalDaysFull, totalDaysHalf)

      if (totalEffectiveDays === 0) return // Skip employees with no attendance

      // Calculate base pay
      const basePay = totalEffectiveDays * employee.daily_rate

      // Calculate meal pay
      let mealPay = 0
      employeeAttendance.forEach(attendance => {
        if (attendance.meal_type === 'FULL') {
          mealPay += mealAmountFull
        } else if (attendance.meal_type === 'HALF') {
          mealPay += mealAmountHalf
        }
      })

      // Calculate responsibility allowance
      const allowanceForPeriod = calculateResponsibilityAllowance(
        employee.monthly_responsibility_allowance,
        totalEffectiveDays,
        totalDaysInPeriod
      )

      // Calculate allowance allocation by project
      let totalAllowanceAllocated = 0
      Object.entries(projectDays).forEach(([projId, days]) => {
        const effectiveDaysOnProject = calculateEffectiveDays(days.full, days.half)
        if (effectiveDaysOnProject > 0) {
          const allowanceAllocated = calculateAllowanceAllocation(
            allowanceForPeriod,
            effectiveDaysOnProject,
            totalEffectiveDays
          )
          totalAllowanceAllocated += allowanceAllocated
        }
      })

      payrollItems.push({
        id: `${employee.id}-${periodStart}`,
        payroll_id: 'new',
        employee_id: employee.id,
        days_full: totalDaysFull,
        days_half: totalDaysHalf,
        base_pay: Math.round(basePay),
        meal_pay: Math.round(mealPay),
        responsibility_allowance_allocated: Math.round(totalAllowanceAllocated),
        other_allowances: 0,
        total: Math.round(basePay + mealPay + totalAllowanceAllocated)
      })
    })

    return payrollItems
  }

  const handleGeneratePayroll = () => {
    const [year, month] = selectedPeriod.split('-')
    const periodStart = `${year}-${month.padStart(2, '0')}-01`
    const lastDay = new Date(parseInt(year), parseInt(month), 0).getDate()
    const periodEnd = `${year}-${month.padStart(2, '0')}-${lastDay.toString().padStart(2, '0')}`
    
    const payroll = calculatePayroll(periodStart, periodEnd, selectedProject === 'all' ? undefined : selectedProject)
    setGeneratedPayroll(payroll)
    setIsGenerateModalOpen(true)
  }

  const getEmployeeName = (employeeId: string) => {
    return mockEmployees.find(emp => emp.id === employeeId)?.name || 'Unknown'
  }

  const totalPayroll = generatedPayroll.reduce((sum, item) => sum + item.total, 0)
  const totalBasePay = generatedPayroll.reduce((sum, item) => sum + item.base_pay, 0)
  const totalMealPay = generatedPayroll.reduce((sum, item) => sum + item.meal_pay, 0)
  const totalResponsibilityAllowance = generatedPayroll.reduce((sum, item) => sum + item.responsibility_allowance_allocated, 0)

  return (
    <DashboardLayout 
      title="Tính lương" 
      description="Tính toán và phân bổ lương cho nhân viên theo kỳ"
    >
      <div className="space-y-6">
        {/* Header Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calculator className="h-5 w-5 mr-2" />
              Tính lương kỳ
            </CardTitle>
            <CardDescription>
              Tính toán lương và phụ cấp trách nhiệm cho nhân viên
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium">Kỳ lương</label>
                <Input
                  type="month"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Dự án</label>
                <select 
                  value={selectedProject} 
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full p-2 border rounded-md mt-1"
                >
                  <option value="all">Tất cả dự án</option>
                  {mockProjects.map(project => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <Button onClick={handleGeneratePayroll} className="w-full">
                  <Calculator className="h-4 w-4 mr-2" />
                  Tính lương
                </Button>
              </div>
              <div className="flex items-end">
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Xuất báo cáo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payroll Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Tổng lương cơ bản</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalBasePay)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Tổng tiền ăn</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{formatCurrency(totalMealPay)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Phụ cấp trách nhiệm</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{formatCurrency(totalResponsibilityAllowance)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Tổng chi trả</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{formatCurrency(totalPayroll)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Existing Payrolls */}
        <Card>
          <CardHeader>
            <CardTitle>Bảng lương đã tạo</CardTitle>
            <CardDescription>
              Lịch sử các kỳ lương đã được tính toán
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kỳ lương</TableHead>
                  <TableHead>Dự án</TableHead>
                  <TableHead>Tổng tiền</TableHead>
                  <TableHead>Ngày tạo</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPayrolls.map((payroll) => (
                  <TableRow key={payroll.id}>
                    <TableCell className="font-medium">
                      {new Date(payroll.period_start).toLocaleDateString('vi-VN')} - {new Date(payroll.period_end).toLocaleDateString('vi-VN')}
                    </TableCell>
                    <TableCell>
                      {payroll.project_id ? 
                        mockProjects.find(p => p.id === payroll.project_id)?.name : 
                        'Tất cả dự án'
                      }
                    </TableCell>
                    <TableCell>{formatCurrency(payroll.total_amount)}</TableCell>
                    <TableCell>{new Date(payroll.created_at).toLocaleDateString('vi-VN')}</TableCell>
                    <TableCell>
                      <Badge variant="success">Đã thanh toán</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Generate Payroll Modal */}
        {isGenerateModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Kết quả tính lương - {selectedPeriod}</CardTitle>
                <CardDescription>
                  Chi tiết lương và phụ cấp cho từng nhân viên
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Summary */}
                <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{formatCurrency(totalBasePay)}</div>
                    <div className="text-sm text-gray-600">Lương cơ bản</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{formatCurrency(totalMealPay)}</div>
                    <div className="text-sm text-gray-600">Tiền ăn</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{formatCurrency(totalResponsibilityAllowance)}</div>
                    <div className="text-sm text-gray-600">Phụ cấp trách nhiệm</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{formatCurrency(totalPayroll)}</div>
                    <div className="text-sm text-gray-600">Tổng cộng</div>
                  </div>
                </div>

                {/* Payroll Details Table */}
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nhân viên</TableHead>
                      <TableHead>Ngày công</TableHead>
                      <TableHead>Lương cơ bản</TableHead>
                      <TableHead>Tiền ăn</TableHead>
                      <TableHead>Phụ cấp trách nhiệm</TableHead>
                      <TableHead>Khác</TableHead>
                      <TableHead>Tổng cộng</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {generatedPayroll.map((item) => {
                      const employee = mockEmployees.find(emp => emp.id === item.employee_id)
                      return (
                        <TableRow key={item.employee_id}>
                          <TableCell className="font-medium">
                            <div>
                              <div>{employee?.name}</div>
                              <div className="text-sm text-gray-500">
                                {employee?.role_type === 'FOREMAN' ? 'Đội trưởng' : 
                                 employee?.role_type === 'WORKER' ? 'Thợ chính' :
                                 employee?.role_type === 'ASSISTANT' ? 'Thợ phụ' : 'Thuê ngoài'}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div>{item.days_full} ngày</div>
                              <div className="text-gray-500">{item.days_half} nửa ngày</div>
                            </div>
                          </TableCell>
                          <TableCell>{formatCurrency(item.base_pay)}</TableCell>
                          <TableCell>{formatCurrency(item.meal_pay)}</TableCell>
                          <TableCell>
                            {item.responsibility_allowance_allocated > 0 ? (
                              <span className="text-green-600 font-medium">
                                {formatCurrency(item.responsibility_allowance_allocated)}
                              </span>
                            ) : (
                              '-'
                            )}
                          </TableCell>
                          <TableCell>{formatCurrency(item.other_allowances)}</TableCell>
                          <TableCell className="font-bold">{formatCurrency(item.total)}</TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsGenerateModalOpen(false)}>
                    Đóng
                  </Button>
                  <Button onClick={() => {
                    // Save payroll logic here
                    alert('Đã lưu bảng lương thành công!')
                    setIsGenerateModalOpen(false)
                  }}>
                    Lưu bảng lương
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
