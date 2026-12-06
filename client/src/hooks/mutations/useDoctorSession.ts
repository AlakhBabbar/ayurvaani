import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/hooks/queries/queryKeys'
import { useSession } from '@/hooks/useSession'
import { signInDoctor, signUpDoctor } from '@/services/api'
import type { DoctorSession, DoctorSignupBody, LoginBody } from '@/types'

/** Stores a new doctor session and drops any queue loaded for the previous doctor. */
function useStartSession() {
  const { setDoctor } = useSession()
  const queryClient = useQueryClient()
  return ({ doctor, token }: DoctorSession) => {
    queryClient.removeQueries({ queryKey: queryKeys.visits.all })
    setDoctor({ id: doctor.id, name: doctor.name, token })
  }
}

/** Signs the doctor in with email and password and makes them the doctor of this session. */
export function useDoctorSignIn() {
  const onSuccess = useStartSession()
  return useMutation({ mutationFn: (body: LoginBody) => signInDoctor(body), onSuccess })
}

/** Creates the doctor's account and makes them the doctor of this session. */
export function useDoctorSignUp() {
  const onSuccess = useStartSession()
  return useMutation({ mutationFn: (body: DoctorSignupBody) => signUpDoctor(body), onSuccess })
}
