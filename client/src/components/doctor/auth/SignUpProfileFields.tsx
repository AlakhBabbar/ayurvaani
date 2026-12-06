import { ChipGroup } from '@/components/ui/ChipGroup'
import { TextField } from '@/components/ui/TextField'
import { LANGUAGES } from '@/constants/languages'
import {
  DEPARTMENT_IDS,
  EXPERIENCE_MAX_YEARS,
  FOCUS_AREA_IDS,
  PATIENT_GROUPS,
  QUALIFICATION_MAX_LENGTH,
} from '@/constants/doctorProfile'
import { useT } from '@/hooks/useT'
import type { SetSignUpField, SignUpDraft, SignUpField } from '@/utils/doctorAuthForm'

export interface SignUpProfileFieldsProps {
  draft: SignUpDraft
  set: SetSignUpField
  errorFor: (field: SignUpField) => string | undefined
}

/** The practice questions: departments, complaints, languages, patient groups, experience, emergencies. */
export function SignUpProfileFields({ draft, set, errorFor }: SignUpProfileFieldsProps) {
  const { t } = useT('doctorAuth')

  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-lg font-semibold text-ink">{t('signUp.practiceHeading')}</h2>
      <ChipGroup
        legend={t('field.departments')}
        hint={t('field.departmentsHint')}
        options={DEPARTMENT_IDS.map((id) => ({ value: id, label: t(`department.${id}`) }))}
        value={draft.departments}
        onChange={(next) => set('departments', next)}
        error={errorFor('departments')}
      />
      <ChipGroup
        legend={t('field.focusAreas')}
        hint={t('field.focusAreasHint')}
        options={FOCUS_AREA_IDS.map((id) => ({ value: id, label: t(`focus.${id}`) }))}
        value={draft.focusAreas}
        onChange={(next) => set('focusAreas', next)}
        error={errorFor('focusAreas')}
      />
      <ChipGroup
        legend={t('field.languages')}
        hint={t('field.languagesHint')}
        options={LANGUAGES.map((language) => ({ value: language.code, label: language.englishName }))}
        value={draft.languages}
        onChange={(next) => set('languages', next)}
        error={errorFor('languages')}
      />
      <ChipGroup
        legend={t('field.patientGroups')}
        hint={t('field.patientGroupsHint')}
        options={PATIENT_GROUPS.map((id) => ({ value: id, label: t(`group.${id}`) }))}
        value={draft.patientGroups}
        onChange={(next) => set('patientGroups', next)}
        error={errorFor('patientGroups')}
      />
      <TextField
        label={t('field.years')}
        name="yearsOfExperience"
        type="number"
        inputMode="numeric"
        min={0}
        max={EXPERIENCE_MAX_YEARS}
        step={1}
        required
        inputClassName="max-w-32"
        value={draft.yearsOfExperience}
        onChange={(event) => set('yearsOfExperience', event.target.value)}
        error={errorFor('yearsOfExperience')}
      />
      <TextField
        label={t('field.qualification')}
        name="qualification"
        required
        maxLength={QUALIFICATION_MAX_LENGTH}
        hint={t('field.qualificationHint')}
        value={draft.qualification}
        onChange={(event) => set('qualification', event.target.value)}
        error={errorFor('qualification')}
      />
      <label className="flex min-h-12 items-center gap-3 text-base font-medium text-ink">
        <input
          type="checkbox"
          name="seesEmergencies"
          className="size-5 shrink-0 accent-brand"
          checked={draft.seesEmergencies}
          onChange={(event) => set('seesEmergencies', event.target.checked)}
        />
        {t('field.emergencies')}
      </label>
    </section>
  )
}
