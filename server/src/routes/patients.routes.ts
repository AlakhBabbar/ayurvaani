import { Router } from 'express'
import { createPatientHandler, getPatientHandler } from '../controllers/patients.controller'
import { requireRole } from '../middlewares/actor'
import { limit } from '../middlewares/rateLimit'

export const patientsRouter = Router()

patientsRouter.post('/', limit(30), createPatientHandler)
patientsRouter.get('/:patientId', requireRole('patient', 'doctor'), getPatientHandler)
