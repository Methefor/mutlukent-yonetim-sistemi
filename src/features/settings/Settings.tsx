import { useState } from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon, Monitor } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'

type Tab = 'profil' | 'bildirimler' | 'gorunum'

const tabs: { id: Tab; label: string }[] = [
  { id: 'profil', label: 'Profil' },
  { id: 'bildirimler', label: 'Bildirimler' },
  { id: 'gorunum', label: 'Görünüm' },
]

export default function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>('profil')
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Ayarlar</h1>
        <p className="text-sm text-muted-foreground">Hesap ve uygulama ayarları</p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 rounded-lg bg-muted p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profil */}
      {activeTab === 'profil' && (
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle className="text-base">Profil Bilgileri</CardTitle>
            <CardDescription>Hesap bilgilerinizi güncelleyin</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Ad Soyad</label>
              <Input defaultValue="Admin Kullanıcı" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">E-posta</label>
              <Input type="email" defaultValue="admin@mutlukent.com" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Telefon</label>
              <Input type="tel" placeholder="+90 5xx xxx xx xx" />
            </div>
            <Button className="w-fit">Kaydet</Button>
          </CardContent>
        </Card>
      )}

      {/* Bildirimler */}
      {activeTab === 'bildirimler' && (
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle className="text-base">Bildirim Tercihleri</CardTitle>
            <CardDescription>Hangi bildirimleri almak istediğinizi seçin</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {[
              { id: 'daily', label: 'Günlük rapor özeti', description: 'Her gün saat 20:00\'de' },
              { id: 'approval', label: 'Rapor onay bildirimleri', description: 'Rapor onaylandığında veya reddedildiğinde' },
              { id: 'threshold', label: 'Ciro uyarıları', description: 'Hedef ciro aşıldığında' },
            ].map((item) => (
              <label key={item.id} className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" defaultChecked className="mt-0.5 h-4 w-4 rounded border-input accent-primary" />
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </label>
            ))}
            <Button className="w-fit">Kaydet</Button>
          </CardContent>
        </Card>
      )}

      {/* Görünüm */}
      {activeTab === 'gorunum' && (
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle className="text-base">Tema</CardTitle>
            <CardDescription>Uygulama görünümünü özelleştirin</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'light', label: 'Açık', icon: <Sun className="h-5 w-5" /> },
                { value: 'dark', label: 'Koyu', icon: <Moon className="h-5 w-5" /> },
                { value: 'system', label: 'Sistem', icon: <Monitor className="h-5 w-5" /> },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTheme(option.value)}
                  className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 text-sm font-medium transition-colors ${
                    theme === option.value
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                  }`}
                >
                  {option.icon}
                  {option.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
