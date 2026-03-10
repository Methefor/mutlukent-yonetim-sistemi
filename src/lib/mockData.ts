export const mockMetrics = {
  dailyRevenue: 45230,
  weeklyRevenue: 312450,
  monthlyRevenue: 1234890,
  activeBranches: 5,
}

export const mockBranches = [
  { id: '1', name: 'Merkez Şube' },
  { id: '2', name: 'Kuzey Şube' },
  { id: '3', name: 'Güney Şube' },
  { id: '4', name: 'Doğu Şube' },
  { id: '5', name: 'Batı Şube' },
]

export type ReportStatus = 'onaylandi' | 'bekliyor' | 'reddedildi'

export interface MockReport {
  id: string
  date: string
  branch: string
  totalRevenue: number
  status: ReportStatus
}

export const mockReports: MockReport[] = [
  { id: '1', date: '2026-03-10', branch: 'Merkez Şube', totalRevenue: 12450, status: 'onaylandi' },
  { id: '2', date: '2026-03-10', branch: 'Kuzey Şube', totalRevenue: 9870, status: 'onaylandi' },
  { id: '3', date: '2026-03-09', branch: 'Güney Şube', totalRevenue: 11200, status: 'bekliyor' },
  { id: '4', date: '2026-03-09', branch: 'Doğu Şube', totalRevenue: 7650, status: 'bekliyor' },
  { id: '5', date: '2026-03-08', branch: 'Batı Şube', totalRevenue: 4060, status: 'reddedildi' },
]

export const MOCK_EMAIL = 'admin@mutlukent.com'
export const MOCK_PASSWORD = 'admin123'
