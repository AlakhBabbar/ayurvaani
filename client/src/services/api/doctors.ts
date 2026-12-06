import type { DoctorSession, DoctorSignupBody, LoginBody } from '@/types'
import { request } from './request'

/** POST /auth/doctor/signup: creates the doctor's account and signs them in. */
export function signUpDoctor(body: DoctorSignupBody): Promise<DoctorSession> {
  return request<DoctorSession>('/auth/doctor/signup', { method: 'POST', body })
}

/** POST /auth/doctor/login: signs the doctor in with email and password. */
export function signInDoctor(body: LoginBody): Promise<DoctorSession> {
  return request<DoctorSession>('/auth/doctor/login', { method: 'POST', body })
}
