import type { ReactNode } from 'react'

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-[100dvh] bg-[#EFE6DC] p-4 md:p-10">
      <div className="mx-auto max-w-7xl">{children}</div>
    </div>
  )
}
