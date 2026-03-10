import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Plus, Filter } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { mockReports, mockBranches, type ReportStatus } from '../../lib/mockData'

const statusLabels: Record<ReportStatus, string> = {
  onaylandi: 'Onaylandı',
  bekliyor: 'Bekliyor',
  reddedildi: 'Reddedildi',
}

const statusColors: Record<ReportStatus, string> = {
  onaylandi: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  bekliyor: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  reddedildi: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(value)
}

export default function ReportList() {
  const navigate = useNavigate()
  const [dateFilter, setDateFilter] = useState('')
  const [branchFilter, setBranchFilter] = useState('')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Raporlar</h1>
          <p className="text-sm text-muted-foreground">Günlük ciro raporları</p>
        </div>
        <Button size="sm" onClick={() => navigate('/reports/new')}>
          <Plus className="mr-1 h-4 w-4" />
          Yeni Rapor
        </Button>
      </div>

      {/* Filtre UI */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-medium">
            <Filter className="h-4 w-4" />
            Filtrele
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="sm:max-w-[180px]"
          />
          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring sm:max-w-[200px]"
          >
            <option value="">Tüm Şubeler</option>
            {mockBranches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
          <Button
            variant="outline"
            size="sm"
            onClick={() => { setDateFilter(''); setBranchFilter('') }}
          >
            Temizle
          </Button>
        </CardContent>
      </Card>

      {/* Tablo - desktop */}
      <div className="hidden rounded-lg border sm:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Tarih</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Şube</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Toplam Ciro</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Durum</th>
            </tr>
          </thead>
          <tbody>
            {mockReports.map((report) => (
              <tr key={report.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3">{report.date}</td>
                <td className="px-4 py-3">{report.branch}</td>
                <td className="px-4 py-3 text-right font-medium">{formatCurrency(report.totalRevenue)}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[report.status]}`}>
                    {statusLabels[report.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Kart listesi - mobil */}
      <div className="flex flex-col gap-3 sm:hidden">
        {mockReports.map((report) => (
          <Card key={report.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{report.branch}</p>
                  <p className="text-xs text-muted-foreground">{report.date}</p>
                </div>
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[report.status]}`}>
                  {statusLabels[report.status]}
                </span>
              </div>
              <p className="mt-2 text-lg font-bold">{formatCurrency(report.totalRevenue)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
