// src/data/mockDeals.js
export const stages = [
  { value: 'lead', label: 'Lead' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'proposal', label: 'Proposal' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'closed_won', label: 'Closed Won' },
  { value: 'closed_lost', label: 'Closed Lost' }
];

export const priorities = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
];

export const mockDeals = [
  {
    id: '1',
    name: 'Enterprise Software License',
    company: 'TechCorp Inc.',
    contact: 'John Smith',
    email: 'john@techcorp.com',
    phone: '+1 (555) 123-4567',
    value: 50000,
    stage: 'negotiation',
    priority: 'high',
    description: 'Annual license for enterprise software suite',
    expectedCloseDate: '2024-12-15',
    createdAt: '2024-11-10T10:30:00Z'
  },
  {
    id: '2',
    name: 'Marketing Campaign',
    company: 'Global Marketing Ltd.',
    contact: 'Sarah Johnson',
    email: 'sarah@globalmarketing.com',
    phone: '+1 (555) 987-6543',
    value: 25000,
    stage: 'proposal',
    priority: 'medium',
    description: 'Q1 digital marketing campaign',
    expectedCloseDate: '2024-12-20',
    createdAt: '2024-11-05T14:20:00Z'
  },
  {
    id: '3',
    name: 'Cloud Migration Services',
    company: 'Retail Solutions LLC',
    contact: 'Mike Wilson',
    email: 'mike@retailsolutions.com',
    phone: '+1 (555) 456-7890',
    value: 75000,
    stage: 'qualified',
    priority: 'high',
    description: 'Full infrastructure migration to cloud',
    expectedCloseDate: '2025-01-15',
    createdAt: '2024-10-28T09:15:00Z'
  },
  {
    id: '4',
    name: 'IT Support Contract',
    company: 'MediCare Hospital',
    contact: 'Dr. Emily Brown',
    email: 'emily@medicare.org',
    phone: '+1 (555) 234-5678',
    value: 120000,
    stage: 'closed_won',
    priority: 'high',
    description: '24/7 IT support and maintenance',
    expectedCloseDate: '2024-11-01',
    createdAt: '2024-09-15T11:45:00Z'
  },
  {
    id: '5',
    name: 'Mobile App Development',
    company: 'StartUp Innovations',
    contact: 'Alex Chen',
    email: 'alex@startupinnovations.com',
    phone: '+1 (555) 876-5432',
    value: 45000,
    stage: 'lead',
    priority: 'medium',
    description: 'Custom mobile application development',
    expectedCloseDate: '2025-02-28',
    createdAt: '2024-11-12T16:40:00Z'
  }
];