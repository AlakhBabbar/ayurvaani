import { CaretRightIcon, StethoscopeIcon, UserIcon } from '@phosphor-icons/react'
import { LanguageSwitcher } from '@/components/language/LanguageSwitcher'
import { PageHeader } from '@/components/ui/PageHeader'
import { Screen } from '@/components/ui/Screen'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { paths } from '@/routes/paths'

/**
 * Console selection screen shown after choosing a language.
 * Lets the user choose between Patient Console (`/`) and Doctor Console (`/doctor`).
 */
export default function ConsoleSelectPage() {
  const navigate = useAppNavigate()

  return (
    <Screen
      header={
        <PageHeader
          onBack={() => navigate(paths.language, { direction: 'back' })}
          backLabel="Back"
          trailing={<LanguageSwitcher />}
        />
      }
    >
      <div className="animate-fade-slide-up flex flex-1 flex-col justify-center py-4">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-[#f3d5dd] bg-[#fdf2f5] px-3 py-1 text-xs font-medium text-[#96455a]">
            Select Workspace
          </span>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            How would you like to continue?
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">
            Choose your console to begin a patient intake or manage your clinical queue.
          </p>
        </div>

        <div className="mt-8 grid gap-4">
          {/* Patient Console */}
          <button
            type="button"
            onClick={() => navigate(paths.name)}
            className="group flex w-full items-center gap-4 rounded-2xl border border-stone-200/80 bg-white/90 p-5 text-start shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#1f4e46]/40 hover:bg-gradient-to-br hover:from-[#ebf4f1]/70 hover:to-[#fdf2f5]/50 hover:shadow-md active:scale-[0.98]"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-transform duration-200 group-hover:scale-105">
              <UserIcon size={24} weight="duotone" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-semibold leading-snug text-ink">Patient Console</span>
              <span className="mt-0.5 block text-sm leading-relaxed text-ink-soft">
                Start your guided Ayurvedic intake in your preferred language.
              </span>
            </span>
            <CaretRightIcon
              size={22}
              aria-hidden
              className="shrink-0 text-ink-faint transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-brand rtl:-scale-x-100"
            />
          </button>

          {/* Doctor Console */}
          <button
            type="button"
            onClick={() => navigate(paths.doctorEntry)}
            className="group flex w-full items-center gap-4 rounded-2xl border border-stone-200/80 bg-white/90 p-5 text-start shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#b55d73]/40 hover:bg-gradient-to-br hover:from-[#fdf2f5]/60 hover:to-[#ebf4f1]/60 hover:shadow-md active:scale-[0.98]"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fdf2f5] text-[#96455a] transition-transform duration-200 group-hover:scale-105">
              <StethoscopeIcon size={24} weight="duotone" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-semibold leading-snug text-ink">Doctor Console</span>
              <span className="mt-0.5 block text-sm leading-relaxed text-ink-soft">
                Access the clinical queue, patient summaries, and visit notes.
              </span>
            </span>
            <CaretRightIcon
              size={22}
              aria-hidden
              className="shrink-0 text-ink-faint transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-[#96455a] rtl:-scale-x-100"
            />
          </button>
        </div>
      </div>
    </Screen>
  )
}
