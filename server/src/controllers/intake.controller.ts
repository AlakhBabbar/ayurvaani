import type { Request, Response } from 'express'
import { z } from 'zod'
import { LANGUAGE_CODES } from '../constants/languages'
import { getLocalizedScript } from '../services/intake/script.service'
import type { IntakeScript } from '../types'

const scriptParamsSchema = z.object({ lang: z.enum(LANGUAGE_CODES) })

export async function getIntakeScript(req: Request, res: Response<IntakeScript>) {
  const { lang } = scriptParamsSchema.parse(req.params)
  res.json(await getLocalizedScript(lang))
}
