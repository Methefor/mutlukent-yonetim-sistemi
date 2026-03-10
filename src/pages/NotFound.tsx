import { useNavigate } from 'react-router'
import { Button } from '../components/ui/button'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <p className="text-7xl font-bold text-muted-foreground">404</p>
      <h1 className="text-2xl font-semibold">Sayfa Bulunamadı</h1>
      <p className="text-sm text-muted-foreground text-center">
        Aradığınız sayfa mevcut değil veya taşınmış olabilir.
      </p>
      <Button onClick={() => navigate('/dashboard')}>Ana Sayfaya Dön</Button>
    </div>
  )
}
