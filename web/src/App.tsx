import { useState } from 'react'

import { AppLayout } from './components/AppLayout'
import { PhoneShell } from './components/PhoneShell'
import { CalendarScreen } from './screens/CalendarScreen'
import { EntryDetailScreen } from './screens/EntryDetailScreen'
import { LoginScreen } from './screens/LoginScreen'
import { MoodsScreen } from './screens/MoodsScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { StatsScreen } from './screens/StatsScreen'
import type { TabKey } from './types/ui'

function App() {
  const [active, setActive] = useState<TabKey>('login')

  const renderScreen = () => {
    if (active === 'login') {
      return <LoginScreen onNavigate={setActive} />
    }

    if (active === 'entry') {
      return <EntryDetailScreen onNavigate={setActive} />
    }

    if (active === 'moods') {
      return <MoodsScreen onNavigate={setActive} />
    }

    if (active === 'stats') {
      return <StatsScreen onNavigate={setActive} />
    }

    if (active === 'settings') {
      return <SettingsScreen onNavigate={setActive} />
    }

    return <CalendarScreen onNavigate={setActive} />
  }

  return (
    <AppLayout>
      <div className="mx-auto flex min-h-[calc(100dvh-2rem)] items-center justify-center md:min-h-[calc(100dvh-5rem)]">
        <PhoneShell>{renderScreen()}</PhoneShell>
      </div>
    </AppLayout>
  )
}

export default App
