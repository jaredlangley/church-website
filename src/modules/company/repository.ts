import { departments } from './content/departments';
import { employees } from './content/employees';
import { changes } from './content/changes';
import {
  approvals,
  conversations,
  memory,
  overview,
  tasks,
} from './content/mock-data';

export const companyRepository = {
  getOverview: () => overview,
  getDepartments: () => departments,
  getEmployees: () => employees,
  getEmployee: (slug: string) =>
    employees.find((employee) => employee.slug === slug),
  getEmployeeConversations: (id: string) =>
    conversations.filter((item) => item.employeeId === id),
  getTasks: () => tasks,
  getTask: (id: string) => tasks.find((task) => task.id === id),
  getApprovals: () => approvals,
  getMemory: () => memory,
  getLatestChanges: (limit = 3) =>
    [...changes]
      .sort((a, b) => Date.parse(b.occurredAt) - Date.parse(a.occurredAt))
      .slice(0, limit),
  getChange: (id: string) => changes.find((change) => change.id === id),
} as const;
