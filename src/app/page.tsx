import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { 
  Users, 
  Building2, 
  Clock, 
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign
} from 'lucide-react'

// Mock data - sẽ được thay thế bằng API calls thực tế
const stats = {
  totalEmployees: 25,
  activeProjects: 8,
  totalRevenue: 2500000000,
  totalExpenses: 1800000000,
  monthlyPayroll: 450000000,
  pendingPayments: 320000000
}

const recentActivities = [
  {
    id: 1,
    type: 'payroll',
    message: 'Tính lương tháng 10/2024 đã được tạo',
    time: '2 giờ trước',
    amount: 450000000
  },
  {
    id: 2,
    type: 'attendance',
    message: 'Chấm công cho 15 nhân viên dự án ABC',
    time: '4 giờ trước',
    amount: null
  },
  {
    id: 3,
    type: 'expense',
    message: 'Chi phí vật tư dự án XYZ',
    time: '6 giờ trước',
    amount: 25000000
  },
  {
    id: 4,
    type: 'invoice',
    message: 'Thanh toán milestone 1 dự án DEF',
    time: '1 ngày trước',
    amount: 500000000
  }
]

export default function HomePage() {
  return (
    <DashboardLayout 
      title="Trang chủ" 
      description="Tổng quan hệ thống quản lý thu-chi và chấm công"
    >
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tổng nhân viên</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalEmployees}</div>
              <p className="text-xs text-gray-600">
                +2 so với tháng trước
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Dự án đang hoạt động</CardTitle>
              <Building2 className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeProjects}</div>
              <p className="text-xs text-gray-600">
                3 dự án sắp hoàn thành
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Doanh thu tháng này</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</div>
              <p className="text-xs text-green-600">
                +12.5% so với tháng trước
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Chi phí tháng này</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.totalExpenses)}</div>
              <p className="text-xs text-red-600">
                +8.2% so với tháng trước
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lương tháng này</CardTitle>
              <Calculator className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.monthlyPayroll)}</div>
              <p className="text-xs text-gray-600">
                Bao gồm phụ cấp trách nhiệm
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Chờ thanh toán</CardTitle>
              <DollarSign className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.pendingPayments)}</div>
              <p className="text-xs text-yellow-600">
                Cần xử lý sớm
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
            <CardDescription>
              Các hoạt động mới nhất trong hệ thống
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'payroll' ? 'bg-blue-500' :
                      activity.type === 'attendance' ? 'bg-green-500' :
                      activity.type === 'expense' ? 'bg-red-500' :
                      'bg-yellow-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                  {activity.amount && (
                    <div className="text-sm font-medium">
                      {formatCurrency(activity.amount)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Thao tác nhanh</CardTitle>
            <CardDescription>
              Các chức năng thường sử dụng
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <Clock className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <p className="text-sm font-medium">Chấm công</p>
              </button>
              <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <Calculator className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <p className="text-sm font-medium">Tính lương</p>
              </button>
              <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <Building2 className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <p className="text-sm font-medium">Tạo dự án</p>
              </button>
              <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <Users className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <p className="text-sm font-medium">Thêm nhân viên</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
