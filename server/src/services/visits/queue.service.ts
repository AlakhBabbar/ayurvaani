import { countVisits, listVisits } from '../../repositories/visits.repo'
import type { Paginated, VisitCounts, VisitListItem, VisitListQuery } from '../../types'
import type { Actor } from '../../types/express'

/** One page of the doctor's queue; `mine` keeps only visits the calling doctor holds. */
export function listQueue(actor: Actor, query: VisitListQuery): Promise<Paginated<VisitListItem>> {
  return listVisits(query, query.mine ? actor.id : null)
}

export function getQueueCounts(): Promise<VisitCounts> {
  return countVisits()
}
