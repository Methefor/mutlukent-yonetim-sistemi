import { TrendingUp, Calendar, CalendarDays, Store } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { mockMetrics } from '../../lib/mockData'

interface MetricCardProps {
  title: string
  value: string
  icon: React.ReactNode
  description: string
}

function MetricCard({ title, value, icon, description }: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <span className="text-muted-foreground">{icon}</span>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(value)
}

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Genel performans özeti</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <MetricCard
          title="Günlük Ciro"
          value={formatCurrency(mockMetrics.dailyRevenue)}
          icon={<TrendingUp className="h-4 w-4" />}
          description="Bugün (11 Mart 2026)"
        />
        <MetricCard
          title="Haftalık Ciro"
          value={formatCurrency(mockMetrics.weeklyRevenue)}
          icon={<Calendar className="h-4 w-4" />}
          description="Son 7 gün"
        />
        <MetricCard
          title="Aylık Ciro"
          value={formatCurrency(mockMetrics.monthlyRevenue)}
          icon={<CalendarDays className="h-4 w-4" />}
          description="Mart 2026"
        />
        <MetricCard
          title="Aktif Şube"
          value={String(mockMetrics.activeBranches)}
          icon={<Store className="h-4 w-4" />}
          description="Tüm şubeler aktif"
        />
      </div>
    </div>
  )
}
