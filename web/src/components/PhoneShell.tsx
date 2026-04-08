import type { ReactNode } from 'react'

type PhoneShellProps = {
  children: ReactNode
}

export function PhoneShell({ children }: PhoneShellProps) {
  return (
    <div className="w-[390px] overflow-hidden rounded-2xl bg-[#F7EFE7] shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
      {children}
    </div>
  )
}
