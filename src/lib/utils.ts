import { type ClassValue, clsx } from "clsx"

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

// Utility functions for currency formatting
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount)
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('vi-VN').format(num)
}

// Date utilities
export function formatDate(date: string | Date): string {
  const d = new Date(date)
  return d.toLocaleDateString('vi-VN')
}

export function formatDateTime(date: string | Date): string {
  const d = new Date(date)
  return d.toLocaleString('vi-VN')
}

// Role utilities
export function getRoleLabel(role: string): string {
  const roleLabels: Record<string, string> = {
    'ADMIN': 'Quản trị viên',
    'ACCOUNTANT': 'Kế toán',
    'FOREMAN': 'Đội trưởng',
    'WORKER': 'Công nhân',
    'ASSISTANT': 'Thợ phụ',
    'EXTERNAL': 'Thuê ngoài'
  }
  return roleLabels[role] || role
}

export function getRoleTypeLabel(roleType: string): string {
  const roleTypeLabels: Record<string, string> = {
    'FOREMAN': 'Đội trưởng',
    'WORKER': 'Thợ chính',
    'ASSISTANT': 'Thợ phụ',
    'EXTERNAL': 'Thuê ngoài'
  }
  return roleTypeLabels[roleType] || roleType
}

// Attendance utilities
export function getAttendanceTypeLabel(type: string): string {
  const typeLabels: Record<string, string> = {
    'FULL': 'Cả ngày',
    'HALF': 'Nửa ngày',
    'NONE': 'Nghỉ'
  }
  return typeLabels[type] || type
}

export function getMealTypeLabel(type: string): string {
  const typeLabels: Record<string, string> = {
    'FULL': 'Có ăn',
    'HALF': 'Nửa phần',
    'NONE': 'Không ăn'
  }
  return typeLabels[type] || type
}

// Expense type utilities
export function getExpenseTypeLabel(type: string): string {
  const typeLabels: Record<string, string> = {
    'LABOR': 'Lương',
    'FOOD': 'Ăn uống',
    'MATERIAL': 'Vật tư',
    'SUBCONTRACT': 'Thuê ngoài',
    'MISC': 'Phát sinh'
  }
  return typeLabels[type] || type
}

// Validation utilities
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^(\+84|0)[0-9]{9,10}$/
  return phoneRegex.test(phone)
}

// Calculate effective days for payroll
export function calculateEffectiveDays(daysFull: number, daysHalf: number): number {
  return daysFull + (daysHalf * 0.5)
}

// Calculate responsibility allowance for period
export function calculateResponsibilityAllowance(
  monthlyAllowance: number,
  effectiveDays: number,
  totalDaysInPeriod: number
): number {
  if (effectiveDays === 0) return 0
  return Math.round((monthlyAllowance * effectiveDays) / totalDaysInPeriod)
}

// Calculate allowance allocation for project
export function calculateAllowanceAllocation(
  allowanceForPeriod: number,
  effectiveDaysOnProject: number,
  effectiveDaysTotal: number
): number {
  if (effectiveDaysTotal === 0) return 0
  return Math.round((allowanceForPeriod * effectiveDaysOnProject) / effectiveDaysTotal)
}
