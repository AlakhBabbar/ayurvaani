import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClipboardTextIcon,
  LeafIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StethoscopeIcon,
  TranslateIcon,
} from '@phosphor-icons/react'
import { LanguageSwitcher } from '@/components/language/LanguageSwitcher'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { paths } from '@/routes/paths'

const FEATURES = [
  {
    step: '01',
    icon: TranslateIcon,
    title: 'Multilingual Guidance',
    description: 'Share symptoms comfortably in your native Indian language.',
    delay: '180ms',
  },
  {
    step: '02',
    icon: ClipboardTextIcon,
    title: 'Structured Ayurvedic Intake',
    description: 'Guided questions capture constitution, routine, and concerns clearly.',
    delay: '240ms',
  },
  {
    step: '03',
    icon: StethoscopeIcon,
    title: 'Doctor-Ready Summary',
    description: 'Gives your consulting physician organized context before your session begins.',
    delay: '300ms',
  },
] as const

const PREVIEW_STEPS = [
  {
    icon: TranslateIcon,
    label: 'Choose your language',
    detail: 'Hindi, Tamil, Telugu, Bengali & 6 more',
    done: true,
  },
  {
    icon: ClipboardTextIcon,
    label: 'Share symptoms & routine',
    detail: 'Voice or tap — at your own pace',
    done: true,
  },
  {
    icon: StethoscopeIcon,
    label: 'Ready for your physician',
    detail: 'Organized clinical & prakriti notes',
    done: false,
  },
] as const

/** Root landing page for AyurVaani. Transitions into the patient intake flow on "Next". */
export default function LandingPage() {
  const navigate = useAppNavigate()

  return (
    <div className="relative min-h-dvh overflow-hidden text-ink">
      {/* Ambient organic glow + subtle botanical radial backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-28 -left-24 h-96 w-96 rounded-full bg-brand/12 blur-3xl" />
        <div
          className="animate-float-slow absolute top-1/4 -right-24 h-[28rem] w-[28rem] rounded-full bg-amber-500/10 blur-3xl"
          style={{ animationDelay: '-4s' }}
        />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'radial-gradient(var(--color-line-strong) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-5 py-5 sm:px-8 sm:py-7">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-line/60 bg-brand-soft text-brand shadow-xs">
              <LeafIcon size={22} weight="duotone" aria-hidden />
            </span>
            <div className="flex flex-col">
              <span className="text-xl font-semibold tracking-tight text-ink">AyurVaani</span>
              <span className="hidden text-[11px] font-medium tracking-wider text-ink-faint uppercase sm:block">
                Clinical Intake
              </span>
            </div>
          </div>
          <LanguageSwitcher />
        </header>

        {/* Split Hero Section */}
        <main className="my-auto py-8 sm:py-12">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Editorial Copy & Primary CTA */}
            <div className="lg:col-span-7">
              <div
                className="animate-fade-slide-up inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-soft/90 px-3.5 py-1.5 text-xs font-medium text-brand shadow-2xs sm:text-sm"
                style={{ animationDelay: '0ms' }}
              >
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden />
                <span>Ayurvedic Clinical Intake &amp; Wellness Companion</span>
              </div>

              <h1
                className="animate-fade-slide-up mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.15]"
                style={{ animationDelay: '80ms' }}
              >
                Thoughtful Ayurvedic intake,{' '}
                <span className="bg-gradient-to-r from-[#1f4e46] via-[#2d6a5e] to-[#b55d73] bg-clip-text text-transparent">
                  before you meet your physician.
                </span>
              </h1>

              <p
                className="animate-fade-slide-up mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
                style={{ animationDelay: '140ms' }}
              >
                AyurVaani bridges traditional Ayurvedic consultation with guided, multilingual patient intake. Prepare
                your symptoms, prakriti and lifestyle notes, and medical context effortlessly in your own language.
              </p>

              <div
                className="animate-fade-slide-up mt-7 flex flex-wrap items-center gap-4"
                style={{ animationDelay: '200ms' }}
              >
                <button
                  type="button"
                  onClick={() => navigate(paths.language)}
                  className="group inline-flex h-13 min-w-44 items-center justify-center gap-2.5 rounded-xl bg-brand px-8 text-base font-medium text-on-brand shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-md active:translate-y-0 active:scale-[0.98]"
                >
                  <span>Next</span>
                  <ArrowRightIcon
                    size={20}
                    aria-hidden
                    className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                  />
                </button>

                <div className="flex items-center gap-2 text-xs font-medium text-ink-soft sm:text-sm">
                  <ShieldCheckIcon size={18} weight="duotone" className="text-brand" aria-hidden />
                  <span>Private &amp; shared only with your doctor</span>
                </div>
              </div>
            </div>

            {/* Right Column: Elevated Clinical Preview Card */}
            <div className="animate-fade-slide-up relative lg:col-span-5" style={{ animationDelay: '160ms' }}>
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#ebf4f1] via-transparent to-[#fdf2f5] opacity-90 blur-2xl"
              />
              <div className="relative rounded-3xl border border-stone-200/75 bg-white/90 p-6 shadow-[0_2px_8px_rgba(28,25,23,0.03),0_18px_40px_-12px_rgba(31,78,70,0.09)] ring-1 ring-inset ring-white backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
                      <SparkleIcon size={18} weight="duotone" aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">Guided Session</p>
                      <p className="text-xs text-ink-faint">Takes less than 2 minutes</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#f3d5dd] bg-[#fdf2f5] px-2.5 py-1 text-xs font-medium text-[#96455a]">
                    10+ Languages
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  {PREVIEW_STEPS.map(({ icon: Icon, label, detail, done }) => (
                    <div
                      key={label}
                      className="flex items-start gap-3.5 rounded-2xl border border-line/80 bg-canvas/70 p-3.5 transition-colors duration-150 hover:border-brand-line/80 hover:bg-brand-soft/30"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface text-brand shadow-2xs">
                        <Icon size={20} weight="duotone" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-ink">{label}</p>
                        <p className="text-xs text-ink-soft">{detail}</p>
                      </div>
                      {done && (
                        <CheckCircleIcon
                          size={18}
                          weight="duotone"
                          className="mt-0.5 shrink-0 text-brand"
                          aria-hidden
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3-Card Feature Grid */}
          <section aria-label="How AyurVaani Works" className="mt-12 sm:mt-14">
            <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
              {FEATURES.map(({ step, icon: Icon, title, description, delay }) => (
                <article
                  key={title}
                  className="animate-fade-slide-up group rounded-2xl border border-line bg-surface p-5 shadow-xs transition-all duration-200 ease-out hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
                  style={{ animationDelay: delay }}
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition-transform duration-200 group-hover:scale-105">
                      <Icon size={24} weight="duotone" aria-hidden />
                    </div>
                    <span className="rounded-full border border-[#f3d5dd] bg-[#fdf2f5] px-2.5 py-0.5 text-xs font-semibold tracking-wider text-[#96455a]">
                      {step}
                    </span>
                  </div>
                  <h2 className="mt-4 text-base font-semibold leading-snug text-ink sm:text-lg">{title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{description}</p>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
