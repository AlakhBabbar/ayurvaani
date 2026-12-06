import type { DepartmentId, PatientGroup } from '../types'

export interface DepartmentInfo {
  id: DepartmentId
  /** English name shown to doctors. */
  label: string
}

/** The hospital's departments, in the order a doctor sees them at sign-up. */
export const DEPARTMENTS: readonly DepartmentInfo[] = [
  { id: 'kayachikitsa', label: 'Kayachikitsa (General medicine)' },
  { id: 'panchakarma', label: 'Panchakarma (Detox and therapy)' },
  { id: 'shalya', label: 'Shalya Tantra (Surgery)' },
  { id: 'shalakya', label: 'Shalakya Tantra (Eye, ear, nose and throat)' },
  { id: 'prasuti_stri_roga', label: "Prasuti and Stri Roga (Women's health)" },
  { id: 'kaumarbhritya', label: 'Kaumarbhritya (Child health)' },
  { id: 'agada_tantra', label: 'Agada Tantra (Skin, allergy and toxicology)' },
  { id: 'swasthavritta', label: 'Swasthavritta (Lifestyle and prevention)' },
]

export const DEPARTMENT_IDS = DEPARTMENTS.map((department) => department.id) as [
  DepartmentId,
  ...DepartmentId[],
]

export const PATIENT_GROUPS: readonly [PatientGroup, ...PatientGroup[]] = [
  'children',
  'adults',
  'elderly',
  'pregnancy',
]
