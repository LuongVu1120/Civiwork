// Types dựa trên database schema

export interface Employee {
  id: string;
  name: string;
  role_type: 'FOREMAN' | 'WORKER' | 'ASSISTANT' | 'EXTERNAL';
  daily_rate: number;
  monthly_responsibility_allowance: number;
  phone?: string;
  created_at: string;
}

export interface Project {
  id: string;
  name: string;
  location?: string;
  contract_value?: number;
  start_date?: string;
  end_date?: string;
  created_at: string;
}

export interface ProjectStage {
  id: string;
  project_id: string;
  name: string;
  target_percent?: number;
  amount?: number;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  created_at: string;
}

export interface Attendance {
  id: string;
  project_id: string;
  employee_id: string;
  date: string;
  attendance_type: 'FULL' | 'HALF' | 'NONE';
  meal_type: 'FULL' | 'HALF' | 'NONE';
  proof_url?: string;
  note?: string;
  created_by?: string;
  created_at: string;
}

export interface Expense {
  id: string;
  project_id: string;
  stage_id?: string;
  type: 'LABOR' | 'FOOD' | 'MATERIAL' | 'SUBCONTRACT' | 'MISC';
  amount: number;
  vendor?: string;
  invoice_url?: string;
  created_by?: string;
  created_at: string;
}

export interface Invoice {
  id: string;
  project_id: string;
  stage_id?: string;
  amount: number;
  due_date?: string;
  paid_amount: number;
  status: 'PENDING' | 'PARTIAL' | 'PAID' | 'OVERDUE';
  created_at: string;
}

export interface Payroll {
  id: string;
  project_id?: string;
  period_start: string;
  period_end: string;
  generated_by?: string;
  total_amount: number;
  created_at: string;
}

export interface PayrollItem {
  id: string;
  payroll_id: string;
  employee_id: string;
  days_full: number;
  days_half: number;
  base_pay: number;
  meal_pay: number;
  responsibility_allowance_allocated: number;
  other_allowances: number;
  total: number;
}

export interface AuditLog {
  id: string;
  entity: string;
  entity_id: string;
  action: string;
  old_value?: any;
  new_value?: any;
  performed_by?: string;
  performed_at: string;
}

// User roles
export type UserRole = 'ADMIN' | 'ACCOUNTANT' | 'FOREMAN' | 'WORKER';

export interface User {
  id: string;
  username: string;
  role: UserRole;
  name: string;
  email?: string;
  created_at: string;
}

// Form types
export interface CreateEmployeeForm {
  name: string;
  role_type: Employee['role_type'];
  daily_rate: number;
  monthly_responsibility_allowance: number;
  phone?: string;
}

export interface CreateProjectForm {
  name: string;
  location?: string;
  contract_value?: number;
  start_date?: string;
  end_date?: string;
}

export interface CreateStageForm {
  name: string;
  target_percent?: number;
  amount?: number;
  status: ProjectStage['status'];
}

export interface AttendanceForm {
  project_id: string;
  employee_id: string;
  date: string;
  attendance_type: Attendance['attendance_type'];
  meal_type: Attendance['meal_type'];
  note?: string;
}

export interface ExpenseForm {
  project_id: string;
  stage_id?: string;
  type: Expense['type'];
  amount: number;
  vendor?: string;
}

// Report types
export interface ProjectSummary {
  project_id: string;
  project_name: string;
  total_revenue: number;
  total_expenses: number;
  labor_cost: number;
  responsibility_allowance: number;
  meal_cost: number;
  material_cost: number;
  subcontract_cost: number;
  misc_cost: number;
  profit: number;
}

export interface PayrollSummary {
  period_start: string;
  period_end: string;
  total_base_pay: number;
  total_meal_pay: number;
  total_responsibility_allowance: number;
  total_other_allowances: number;
  total_paid: number;
  employee_count: number;
}

export interface CashflowReport {
  date: string;
  revenue: number;
  expenses: number;
  net_flow: number;
  cumulative: number;
}

// Utility types
export interface PaginationParams {
  page?: number;
  limit?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface DateRange {
  from: string;
  to: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}
