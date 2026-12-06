import type { MouseEvent } from 'react'
import { Link } from 'react-router'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { PriorityBadge } from '@/components/ui/PriorityBadge'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { getLanguage } from '@/constants/languages'
import { useVisitBackToQueue } from '@/hooks/doctor/useVisitBackToQueue'
import { useVisitMinuteTick } from '@/hooks/doctor/useVisitMinuteTick'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'
import type { Visit } from '@/types'
import { formatDateTime, formatDuration, minutesSince } from '@/utils/datetime'

export interface VisitHeaderProps {
  visit: Visit
}

/** Back link, the patient's name, one line of facts, and the visit's priority and status. */
export function VisitHeader({ visit }: VisitHeaderProps) {
  const { t } = useT('doctorVisit')
  const { t: tc } = useT('common')
  const backToQueue = useVisitBackToQueue()
  const waiting = visit.status === 'waiting' && visit.submittedAt !== null
  useVisitMinuteTick(waiting)

  function goBack(event: MouseEvent<HTMLAnchorElement>) {
    // Let the browser handle opening the queue in a new tab or window.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    backToQueue()
  }

  const { age, sex } = visit.patient
  const ageText = age === null ? null : t('facts.age', { age })
  const sexText = sex === null ? null : tc(`sex.${sex}`)
  const facts = [
    ageText && sexText ? t('facts.ageSex', { age: ageText, sex: sexText }) : (ageText ?? sexText),
    t('facts.language', { language: getLanguage(visit.language).englishName }),
    visit.token && t('facts.token', { token: visit.token }),
    visit.submittedAt && t('facts.checkedIn', { time: formatDateTime(visit.submittedAt) }),
    waiting &&
      visit.submittedAt &&
      t('facts.waiting', { duration: formatDuration(minutesSince(visit.submittedAt)) }),
  ].filter((fact): fact is string => typeof fact === 'string' && fact !== '')

  return (
    <header className="flex flex-col gap-3">
      <Link
        to={paths.doctorQueue()}
        onClick={goBack}
        className={buttonStyles({ variant: 'ghost', className: '-ms-4 self-start' })}
      >
        <ArrowLeftIcon size={20} aria-hidden className="rtl:-scale-x-100" />
        <span>{t('back.queue')}</span>
      </Link>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-xl font-semibold break-words text-ink">{visit.patient.name}</h1>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft tabular">
            {facts.map((fact, index) => (
              <li key={fact} className="flex items-center gap-3">
                {index > 0 && <span aria-hidden className="size-1 rounded-full bg-line-strong" />}
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <PriorityBadge priority={visit.priority} label={tc(`priority.${visit.priority}`)} />
          <StatusBadge status={visit.status} label={tc(`status.${visit.status}`)} />
        </div>
      </div>
    </header>
  )
}
