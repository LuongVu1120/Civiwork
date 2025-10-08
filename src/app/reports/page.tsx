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
import { formatCurrency, formatDate } from '@/lib/utils'
import { 
  BarChart3, 
  Download, 
  Filter, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users,
  Building2,
  Calendar
} from 'lucide-react'
import { ProjectSummary, PayrollSummary, CashflowReport } from '@/types'

// Mock data
const mockProjectSummaries: ProjectSummary[] = [
  {
    project_id: '1',
    project_name: 'Dự án xây dựng nhà máy ABC',
    total_revenue: 2000000000,
    total_expenses: 1500000000,
    labor_cost: 800000000,
    responsibility_allowance: 150000000,
    meal_cost: 120000000,
    material_cost: 300000000,
    subcontract_cost: 100000000,
    misc_cost: 30000000,
    profit: 500000000
  },
  {
    project_id: '2',
    project_name: 'Sửa chữa đường cao tốc',
    total_revenue: 1500000000,
    total_expenses: 1200000000,
    labor_cost: 600000000,
    responsibility_allowance: 100000000,
    meal_cost: 80000000,
    material_cost: 250000000,
    subcontract_cost: 150000000,
    misc_cost: 20000000,
    profit: 300000000
  }
]

const mockPayrollSummaries: PayrollSummary[] = [
  {
    period_start: '2024-10-01',
    period_end: '2024-10-31',
    total_base_pay: 15000000,
    total_meal_pay: 2400000,
    total_responsibility_allowance: 2500000,
    total_other_allowances: 0,
    total_paid: 19900000,
    employee_count: 25
  },
  {
    period_start: '2024-09-01',
    period_end: '2024-09-30',
    total_base_pay: 14000000,
    total_meal_pay: 2200000,
    total_responsibility_allowance: 2400000,
    total_other_allowances: 0,
    total_paid: 18600000,
    employee_count: 23
  }
]

const mockCashflowData: CashflowReport[] = [
  { date: '2024-10-01', revenue: 500000000, expenses: 200000000, net_flow: 300000000, cumulative: 300000000 },
  { date: '2024-10-02', revenue: 0, expenses: 150000000, net_flow: -150000000, cumulative: 150000000 },
  { date: '2024-10-03', revenue: 0, expenses: 180000000, net_flow: -180000000, cumulative: -30000000 },
  { date: '2024-10-04', revenue: 300000000, expenses: 120000000, net_flow: 180000000, cumulative: 150000000 },
  { date: '2024-10-05', revenue: 0, expenses: 160000000, net_flow: -160000000, cumulative: -10000000 }
]

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState('project')
  const [dateRange, setDateRange] = useState({
    from: '2024-10-01',
    to: '2024-10-31'
  })
  const [selectedProject, setSelectedProject] = useState('all')

  const totalRevenue = mockProjectSummaries.reduce((sum, project) => sum + project.total_revenue, 0)
  const totalExpenses = mockProjectSummaries.reduce((sum, project) => sum + project.total_expenses, 0)
  const totalProfit = mockProjectSummaries.reduce((sum, project) => sum + project.profit, 0)
  const totalLaborCost = mockProjectSummaries.reduce((sum, project) => sum + project.labor_cost, 0)
  const totalResponsibilityAllowance = mockProjectSummaries.reduce((sum, project) => sum + project.responsibility_allowance, 0)

  return (
    <DashboardLayout 
      title="Báo cáo" 
      description="Báo cáo tổng hợp thu/chi và lợi nhuận"
    >
      <div className="space-y-6">
        {/* Report Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Báo cáo tổng hợp
            </CardTitle>
            <CardDescription>
              Xem báo cáo chi tiết về thu chi và lợi nhuận
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <label className="text-sm font-medium">Loại báo cáo</label>
                <select 
                  value={selectedReport} 
                  onChange={(e) => setSelectedReport(e.target.value)}
                  className="w-full p-2 border rounded-md mt-1"
                >
                  <option value="project">Báo cáo dự án</option>
                  <option value="payroll">Báo cáo lương</option>
                  <option value="cashflow">Báo cáo dòng tiền</option>
                  <option value="summary">Tổng hợp</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Từ ngày</label>
                <Input
                  type="date"
                  value={dateRange.from}
                  onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Đến ngày</label>
                <Input
                  type="date"
                  value={dateRange.to}
                  onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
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
                  <option value="1">Dự án ABC</option>
                  <option value="2">Dự án cao tốc</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Xuất báo cáo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                Tổng doanh thu
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{formatCurrency(totalRevenue)}</div>
              <p className="text-xs text-gray-600 mt-1">+12.5% so với tháng trước</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <TrendingDown className="h-4 w-4 mr-2 text-red-600" />
                Tổng chi phí
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{formatCurrency(totalExpenses)}</div>
              <p className="text-xs text-gray-600 mt-1">+8.2% so với tháng trước</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <DollarSign className="h-4 w-4 mr-2 text-blue-600" />
                Lợi nhuận
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{formatCurrency(totalProfit)}</div>
              <p className="text-xs text-gray-600 mt-1">
                Tỷ lệ: {((totalProfit / totalRevenue) * 100).toFixed(1)}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <Users className="h-4 w-4 mr-2 text-purple-600" />
                Chi phí nhân sự
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{formatCurrency(totalLaborCost + totalResponsibilityAllowance)}</div>
              <p className="text-xs text-gray-600 mt-1">
                Lương: {formatCurrency(totalLaborCost)} | Phụ cấp: {formatCurrency(totalResponsibilityAllowance)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Project Reports */}
        {selectedReport === 'project' && (
          <Card>
            <CardHeader>
              <CardTitle>Báo cáo theo dự án</CardTitle>
              <CardDescription>
                Chi tiết thu chi và lợi nhuận của từng dự án
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Dự án</TableHead>
                    <TableHead>Doanh thu</TableHead>
                    <TableHead>Chi phí</TableHead>
                    <TableHead>Lương</TableHead>
                    <TableHead>Phụ cấp</TableHead>
                    <TableHead>Ăn uống</TableHead>
                    <TableHead>Vật tư</TableHead>
                    <TableHead>Thuê ngoài</TableHead>
                    <TableHead>Phát sinh</TableHead>
                    <TableHead>Lợi nhuận</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockProjectSummaries.map((project) => (
                    <TableRow key={project.project_id}>
                      <TableCell className="font-medium">{project.project_name}</TableCell>
                      <TableCell className="text-green-600 font-medium">
                        {formatCurrency(project.total_revenue)}
                      </TableCell>
                      <TableCell className="text-red-600">
                        {formatCurrency(project.total_expenses)}
                      </TableCell>
                      <TableCell>{formatCurrency(project.labor_cost)}</TableCell>
                      <TableCell className="text-blue-600">
                        {formatCurrency(project.responsibility_allowance)}
                      </TableCell>
                      <TableCell>{formatCurrency(project.meal_cost)}</TableCell>
                      <TableCell>{formatCurrency(project.material_cost)}</TableCell>
                      <TableCell>{formatCurrency(project.subcontract_cost)}</TableCell>
                      <TableCell>{formatCurrency(project.misc_cost)}</TableCell>
                      <TableCell className={`font-bold ${
                        project.profit >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatCurrency(project.profit)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Payroll Reports */}
        {selectedReport === 'payroll' && (
          <Card>
            <CardHeader>
              <CardTitle>Báo cáo lương</CardTitle>
              <CardDescription>
                Tổng hợp chi phí lương theo kỳ
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kỳ lương</TableHead>
                    <TableHead>Số nhân viên</TableHead>
                    <TableHead>Lương cơ bản</TableHead>
                    <TableHead>Tiền ăn</TableHead>
                    <TableHead>Phụ cấp trách nhiệm</TableHead>
                    <TableHead>Phụ cấp khác</TableHead>
                    <TableHead>Tổng chi trả</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPayrollSummaries.map((payroll, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {formatDate(payroll.period_start)} - {formatDate(payroll.period_end)}
                      </TableCell>
                      <TableCell>{payroll.employee_count}</TableCell>
                      <TableCell>{formatCurrency(payroll.total_base_pay)}</TableCell>
                      <TableCell>{formatCurrency(payroll.total_meal_pay)}</TableCell>
                      <TableCell className="text-blue-600">
                        {formatCurrency(payroll.total_responsibility_allowance)}
                      </TableCell>
                      <TableCell>{formatCurrency(payroll.total_other_allowances)}</TableCell>
                      <TableCell className="font-bold text-purple-600">
                        {formatCurrency(payroll.total_paid)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Cashflow Reports */}
        {selectedReport === 'cashflow' && (
          <Card>
            <CardHeader>
              <CardTitle>Báo cáo dòng tiền</CardTitle>
              <CardDescription>
                Dòng tiền thu chi theo ngày
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ngày</TableHead>
                    <TableHead>Thu</TableHead>
                    <TableHead>Chi</TableHead>
                    <TableHead>Dòng tiền ròng</TableHead>
                    <TableHead>Tích lũy</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockCashflowData.map((cashflow, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {formatDate(cashflow.date)}
                      </TableCell>
                      <TableCell className="text-green-600">
                        {cashflow.revenue > 0 ? formatCurrency(cashflow.revenue) : '-'}
                      </TableCell>
                      <TableCell className="text-red-600">
                        {formatCurrency(cashflow.expenses)}
                      </TableCell>
                      <TableCell className={`font-medium ${
                        cashflow.net_flow >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatCurrency(cashflow.net_flow)}
                      </TableCell>
                      <TableCell className={`font-bold ${
                        cashflow.cumulative >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatCurrency(cashflow.cumulative)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Summary Report */}
        {selectedReport === 'summary' && (
          <div className="space-y-6">
            {/* Cost Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Phân tích chi phí</CardTitle>
                <CardDescription>
                  Phân bổ chi phí theo các loại hình
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {((totalLaborCost / totalExpenses) * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">Lương nhân viên</div>
                    <div className="text-xs text-gray-500">{formatCurrency(totalLaborCost)}</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {((totalResponsibilityAllowance / totalExpenses) * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">Phụ cấp trách nhiệm</div>
                    <div className="text-xs text-gray-500">{formatCurrency(totalResponsibilityAllowance)}</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {((mockProjectSummaries.reduce((sum, p) => sum + p.material_cost, 0) / totalExpenses) * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">Vật tư</div>
                    <div className="text-xs text-gray-500">
                      {formatCurrency(mockProjectSummaries.reduce((sum, p) => sum + p.material_cost, 0))}
                    </div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">
                      {((mockProjectSummaries.reduce((sum, p) => sum + p.subcontract_cost, 0) / totalExpenses) * 100).toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">Thuê ngoài</div>
                    <div className="text-xs text-gray-500">
                      {formatCurrency(mockProjectSummaries.reduce((sum, p) => sum + p.subcontract_cost, 0))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Profitability Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Phân tích lợi nhuận</CardTitle>
                <CardDescription>
                  Tỷ lệ lợi nhuận và hiệu quả dự án
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockProjectSummaries.map((project) => (
                    <div key={project.project_id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium">{project.project_name}</h4>
                        <Badge variant={project.profit >= 0 ? 'success' : 'destructive'}>
                          {((project.profit / project.total_revenue) * 100).toFixed(1)}% lợi nhuận
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-gray-600">Doanh thu</div>
                          <div className="font-medium text-green-600">{formatCurrency(project.total_revenue)}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Chi phí</div>
                          <div className="font-medium text-red-600">{formatCurrency(project.total_expenses)}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Lợi nhuận</div>
                          <div className={`font-medium ${project.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {formatCurrency(project.profit)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
