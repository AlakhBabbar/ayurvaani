import type { Request, Response } from 'express'
import { translateBodySchema } from '../schemas/i18n.schema'
import { translateEntries } from '../services/translation/translation.service'
import type { TranslationBundle } from '../types'

export async function translate(req: Request, res: Response<TranslationBundle>) {
  const { lang, namespace, entries } = translateBodySchema.parse(req.body)
  res.json({ lang, namespace, ...(await translateEntries(lang, namespace, entries)) })
}
