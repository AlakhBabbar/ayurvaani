import { useQuery } from '@tanstack/react-query'
import { getHealth } from '@/services/api'
import { queryKeys } from './queryKeys'

/** Is the API up, and is AI turned on (`data.aiEnabled`). */
export function useHealth() {
  return useQuery({ queryKey: queryKeys.health, queryFn: getHealth, staleTime: 5 * 60_000 })
}
