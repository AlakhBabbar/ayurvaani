import { getLanguage } from '@/constants/languages'
import { useSession } from '@/hooks/useSession'
import { useT, type Translator } from '@/hooks/useT'
import type { QueueStatus, RedFlag, VisitListItem } from '@/types'
import { formatDuration, formatTime, minutesSince } from '@/utils/datetime'

/** Everything a queue row shows, as ready-to-print English text. */
export interface QueueRowText {
  token: string
  name: string
  /** e.g. "34 years, Female". Empty when neither is known. */
  details: string
  problem: string
  /** Set when the problem is missing, so it can be shown softer. */
  problemMissing: boolean
  priority: string
  language: string
  /** Bare value for the table: "12 min" while waiting, the time of day otherwise. */
  time: string
  /** The same with its meaning, for the stacked list: "Waiting 12 min". */
  timeWithLabel: string
  doctor: string
  /** The same with its meaning, for the stacked list: "Doctor: Asha Rao". */
  doctorWithLabel: string
  /** While waiting: "Assigned to Dr Asha Rao" or "Assigned to you". Null when nobody is assigned or not waiting. */
  assignment: string | null
  /** True when the patient is assigned to, or being seen by, the signed-in doctor. */
  mine: boolean
  /** Spoken description of the red flags, or null when there are none. */
  redFlags: { count: number; firstLabel: string; description: string } | null
}

/** Turns one queue item into the text both the table and the stacked list print. */
export function useQueueRowText(): (item: VisitListItem, status: QueueStatus, now: Date) => QueueRowText {
  const { t } = useT('doctorQueue')
  const common = useT('common')
  const { doctor } = useSession()

  return (item, status, now) => {
    const mine = doctor !== null && item.doctorId === doctor.id
    const { age, sex } = item.patient
    const details = [
      age !== null ? t('patient.age', { age }) : null,
      sex !== null ? common.t(`sex.${sex}`) : null,
    ]
      .filter((part) => part !== null)
      .join(', ')
    const since = item.submittedAt ?? item.createdAt
    const waiting = status === 'waiting'
    const time = waiting ? formatDuration(minutesSince(since, now)) : formatTime(since)

    return {
      token: item.token ?? t('patient.noToken'),
      name: item.patient.name,
      details,
      problem: item.complaintId ? common.t(`complaint.${item.complaintId}`) : t('patient.problemMissing'),
      problemMissing: item.complaintId === null,
      priority: common.t(`priority.${item.priority}`),
      language: getLanguage(item.language).englishName,
      time,
      timeWithLabel: waiting ? t('patient.waitingFor', { duration: time }) : t('patient.checkedInAt', { time }),
      doctor: item.doctorName ?? t('patient.noDoctor'),
      doctorWithLabel: t('patient.doctor', { name: item.doctorName ?? t('patient.noDoctor') }),
      assignment:
        waiting && item.doctorName
          ? mine
            ? t('patient.assignedToMe')
            : t('patient.assignedTo', { name: item.doctorName })
          : null,
      mine,
      redFlags: describeFlags(item.redFlags, t),
    }
  }
}

function describeFlags(
  flags: RedFlag[],
  t: Translator<'doctorQueue'>['t'],
): QueueRowText['redFlags'] {
  const first = flags[0]
  if (!first) return null
  const description =
    flags.length === 1
      ? t('patient.redFlag.one', { label: first.label })
      : t('patient.redFlag.many', { count: flags.length, label: first.label })
  return { count: flags.length, firstLabel: first.label, description }
}
