import { Card } from '../components/Card'
import { useT } from '../i18n/useT'
import type { TabKey } from '../types/ui'

type LoginScreenProps = {
  onNavigate: (tab: TabKey) => void
}

export function LoginScreen({ onNavigate }: LoginScreenProps) {
  const t = useT()

  return (
    <>
      <div className="flex flex-col gap-5 px-5 pb-5 pt-10">
        <div className="flex flex-col items-center gap-2">
          <span className="h-[52px] w-[52px] rounded-full bg-[#CC8962]" />
          <h1 className="text-[32px] font-bold text-[#1A1A1A]">Daily Diary</h1>
          <p className="text-sm font-medium text-[#6F6258]">A softer way to journal</p>
        </div>

        <Card className="space-y-[14px] border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.32)]">
          <h2 className="text-lg font-bold text-[#1A1A1A]">{t.loginTitle}</h2>
          <div className="space-y-[6px]">
            <p className="text-xs font-semibold text-[#4C433D]">Email</p>
            <div className="flex h-11 items-center rounded-[10px] bg-[#F7EFE7] px-3 text-[13px] font-medium text-[#6F6258]">
              you@example.com
            </div>
          </div>
          <div className="space-y-[6px]">
            <p className="text-xs font-semibold text-[#4C433D]">Password</p>
            <div className="flex h-11 items-center rounded-[10px] bg-[#F7EFE7] px-3 text-[13px] font-semibold text-[#6F6258]">
              ••••••••
            </div>
          </div>
          <button
            className="h-[50px] w-full rounded-full bg-[#CC8962] text-sm font-semibold text-white transition-all duration-200 hover:brightness-105 active:translate-y-[1px]"
            onClick={() => onNavigate('home')}
            type="button"
          >
            {t.continueButton}
          </button>
          <div className="flex items-center justify-between text-xs">
            <button className="font-medium text-[#6F6258]" type="button">
              Forgot password
            </button>
            <button className="font-semibold text-[#CC8962]" type="button">
              Create account
            </button>
          </div>
        </Card>

        <Card className="space-y-[10px] border border-white/30 shadow-[0_14px_30px_-18px_rgba(48,37,28,0.2)]">
          <p className="text-xs font-semibold text-[#4C433D]">Or continue with</p>
          <div className="grid grid-cols-2 gap-[10px]">
            <button className="h-[42px] rounded-full bg-[#F7EFE7] text-[13px] font-semibold text-[#4C433D]" type="button">
              Google
            </button>
            <button className="h-[42px] rounded-full bg-[#F7EFE7] text-[13px] font-semibold text-[#4C433D]" type="button">
              Apple
            </button>
          </div>
        </Card>

        <p className="text-[11px] font-medium leading-[1.4] text-[#6F6258]">
          By continuing, you agree to the Terms and Privacy Policy.
        </p>
      </div>
    </>
  )
}
