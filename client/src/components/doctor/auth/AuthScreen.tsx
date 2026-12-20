import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { BrandMark } from '@/components/illustrations/BrandMark'
import { PageHeader } from '@/components/ui/PageHeader'
import { Screen } from '@/components/ui/Screen'
import { cx } from '@/components/ui/cx'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { paths } from '@/routes/paths'

export interface AuthScreenProps {
  title: string
  helper: string
  /** e.g. "New here?" before the link. */
  switchText: string
  switchLabel: string
  switchTo: string
  /** Width of the column: `narrow` for sign-in, `wide` for the longer sign-up form. */
  width: 'narrow' | 'wide'
  children: ReactNode
}

/** Frame shared by doctor sign-in and sign-up: mark, title, one helper line, the form, a link to the other. */
export function AuthScreen({ title, helper, switchText, switchLabel, switchTo, width, children }: AuthScreenProps) {
  const navigate = useAppNavigate()

  return (
    <Screen
      header={<PageHeader onBack={() => navigate(paths.console, { direction: 'back' })} backLabel="Back" />}
      className="justify-center py-6"
    >
      <div className={cx('mx-auto flex w-full flex-col gap-8', width === 'narrow' ? 'max-w-sm' : 'max-w-xl')}>
        <div className="flex flex-col gap-3">
          <BrandMark className="size-12" />
          <h1 className="text-xl font-semibold text-ink">{title}</h1>
          <p className="text-base text-ink-soft">{helper}</p>
        </div>
        {children}
        <p className="text-base text-ink-soft">
          {switchText}{' '}
          <Link
            to={switchTo}
            className="rounded-control font-medium text-brand-strong underline underline-offset-4 hover:text-brand"
          >
            {switchLabel}
          </Link>
        </p>
      </div>
    </Screen>
  )
}
