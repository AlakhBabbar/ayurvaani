import { Link } from 'react-router'
import { EmptyQueueArt } from '@/components/illustrations/EmptyQueueArt'
import { EmptyState } from '@/components/ui/EmptyState'
import { buttonStyles } from '@/components/ui/buttonStyles'
import type { QueueQueryResult } from '@/hooks/doctor/useQueueQuery'
import { useT } from '@/hooks/useT'

interface QueueEmptyProps {
  query: QueueQueryResult
}

/** Shown when the current tab has nobody in it, with a way back to everyone when filtered to "mine". */
export function QueueEmpty({ query }: QueueEmptyProps) {
  const { t } = useT('doctorQueue')
  const art = <EmptyQueueArt className="h-32 w-44" />

  if (query.mine) {
    return (
      <EmptyState
        art={art}
        title={t('empty.mine.title')}
        message={t('empty.mine.message')}
        action={
          <Link to={query.hrefFor({ mine: false, page: 1 })} className={buttonStyles({ variant: 'secondary' })}>
            {t('queue.filter.all')}
          </Link>
        }
      />
    )
  }

  if (query.status === 'waiting') {
    return <EmptyState art={art} title={t('empty.waiting.title')} message={t('empty.waiting.message')} />
  }

  return <EmptyState art={art} title={t(`empty.${query.status}.title`)} />
}
