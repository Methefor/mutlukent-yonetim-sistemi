import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { mockBranches } from '../../lib/mockData'

export default function ReportNew() {
  const navigate = useNavigate()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    toast.success('Rapor kaydedildi (mock)')
    navigate('/reports')
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/reports')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Yeni Rapor</h1>
          <p className="text-sm text-muted-foreground">Günlük ciro raporu ekle</p>
        </div>
      </div>

      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle className="text-base">Rapor Bilgileri</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Şube</label>
              <select className="h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring">
                {mockBranches.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Tarih</label>
              <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Toplam Ciro (₺)</label>
              <Input type="number" placeholder="0" min="0" step="0.01" required />
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="submit" className="flex-1">Kaydet</Button>
              <Button type="button" variant="outline" onClick={() => navigate('/reports')}>İptal</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
