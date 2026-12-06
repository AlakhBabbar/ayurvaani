import { useMutation } from '@tanstack/react-query'
import { useSession } from '@/hooks/useSession'
import { createPatient } from '@/services/api'
import type { CreatePatientBody } from '@/types'

/** Registers the patient and makes them the patient of this session. */
export function useCreatePatient() {
  const { setPatient } = useSession()
  return useMutation({
    mutationFn: (body: CreatePatientBody) => createPatient(body),
    onSuccess: ({ patient, token }) => setPatient({ id: patient.id, name: patient.name, token }),
  })
}
