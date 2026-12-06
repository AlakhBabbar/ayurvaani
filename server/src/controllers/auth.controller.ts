import type { Request, Response } from 'express'
import { getActor } from '../middlewares/actor'
import { doctorSignupBodySchema, loginBodySchema } from '../schemas/auth.schema'
import { getSignedInDoctor, logInDoctor, signUpDoctor } from '../services/auth.service'
import type { Doctor, DoctorSession } from '../types'

export async function doctorSignupHandler(req: Request, res: Response<DoctorSession>) {
  const body = doctorSignupBodySchema.parse(req.body)
  res.status(201).json(await signUpDoctor(body))
}

export async function doctorLoginHandler(req: Request, res: Response<DoctorSession>) {
  const body = loginBodySchema.parse(req.body)
  res.json(await logInDoctor(body))
}

export async function doctorMeHandler(req: Request, res: Response<Doctor>) {
  res.json(await getSignedInDoctor(getActor(req).id))
}
