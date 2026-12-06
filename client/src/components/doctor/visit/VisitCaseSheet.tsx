import { useVisitActions } from '@/hooks/doctor/useVisitActions'
import { useVisitNotes } from '@/hooks/doctor/useVisitNotes'
import { useSession } from '@/hooks/useSession'
import type { VisitDetail } from '@/types'
import { AnswerList } from './AnswerList'
import { CaseSummary } from './CaseSummary'
import { RedFlagAlert } from './RedFlagAlert'
import { VisitActions } from './VisitActions'
import { VisitConversation } from './VisitConversation'
import { VisitHeader } from './VisitHeader'
import { VisitNotes } from './VisitNotes'
import { VisitNotesText } from './VisitNotesText'

export interface VisitCaseSheetProps {
  detail: VisitDetail
  summaryTimedOut: boolean
}

/**
 * The loaded case sheet. From `lg`: the sheet on the start side and a sticky panel with actions
 * and notes on the end side. Below `lg` the panel opens up (display: contents) so the parts read
 * header, alerts, actions, summary, notes, conversation, answers. Nothing focusable sits in the reordered
 * parts except the notes, so keyboard order still follows what is on screen.
 */
export function VisitCaseSheet({ detail, summaryTimedOut }: VisitCaseSheetProps) {
  const { visit, answers, chat } = detail
  const { doctor } = useSession()
  const heldByMe = doctor !== null && visit.doctorId === doctor.id
  const canEditNotes = heldByMe && (visit.status === 'in_consultation' || visit.status === 'completed')
  const notes = useVisitNotes(visit)
  const actions = useVisitActions(visit, notes)

  return (
    <div className="flex flex-col gap-8">
      <VisitHeader visit={visit} />
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto_1fr] lg:gap-x-12">
        {visit.redFlags.length > 0 && <RedFlagAlert redFlags={visit.redFlags} className="lg:col-start-1" />}
        <div className="contents lg:sticky lg:top-6 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:flex lg:flex-col lg:gap-8 lg:self-start lg:rounded-card lg:border lg:border-line lg:bg-surface lg:p-5">
          <VisitActions visit={visit} heldByMe={heldByMe} actions={actions} />
          {canEditNotes && (
            <VisitNotes notes={notes} disabled={actions.running !== null} className="order-1 lg:order-none" />
          )}
          {!canEditNotes && visit.doctorNotes && (
            <VisitNotesText notes={visit.doctorNotes} className="order-1 lg:order-none" />
          )}
        </div>
        <CaseSummary summary={visit.summary} timedOut={summaryTimedOut} className="lg:col-start-1" />
        {chat && <VisitConversation chat={chat} className="order-2 lg:order-none lg:col-start-1" />}
        <AnswerList answers={answers} className="order-2 lg:order-none lg:col-start-1" />
      </div>
    </div>
  )
}
