import type { Request, Response } from 'express'
import { getActor } from '../middlewares/actor'
import { createPatientBodySchema, patientParamsSchema } from '../schemas/patients.schema'
import { getPatientFor, registerPatient } from '../services/patients.service'
import type { Patient, PatientSession } from '../types'

export async function createPatientHandler(req: Request, res: Response<PatientSession>) {
  const body = createPatientBodySchema.parse(req.body)
  res.status(201).json(await registerPatient(body))
}

export async function getPatientHandler(req: Request, res: Response<Patient>) {
  const { patientId } = patientParamsSchema.parse(req.params)
  res.json(await getPatientFor(getActor(req), patientId))
}
