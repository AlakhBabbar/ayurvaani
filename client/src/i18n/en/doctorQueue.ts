/** Text for the doctor's patient queue. English is the source; other languages are generated from it. */
export const doctorQueueStrings = {
  'queue.title': 'Patients',
  'queue.updated': 'Updated {time}',
  'queue.loading': 'Loading patients',
  'queue.tabsLabel': 'Patients by status',
  'queue.filterLabel': 'Whose patients to show',
  'queue.filter.all': 'All patients',
  'queue.filter.mine': 'My patients',

  'column.token': 'Token',
  'column.patient': 'Patient',
  'column.problem': 'Main problem',
  'column.priority': 'Priority',
  'column.language': 'Language',
  'column.waiting': 'Waiting',
  'column.checkedIn': 'Checked in',
  'column.doctor': 'Doctor',

  'patient.age': '{age} years',
  'patient.problemMissing': 'Not given',
  'patient.noToken': 'No token',
  'patient.noDoctor': 'Not assigned',
  'patient.waitingFor': 'Waiting {duration}',
  'patient.checkedInAt': 'Checked in {time}',
  'patient.doctor': 'Doctor: {name}',
  'patient.assignedTo': 'Assigned to Dr {name}',
  'patient.assignedToMe': 'Assigned to you',
  'patient.redFlag.one': 'Warning sign: {label}',
  'patient.redFlag.many': '{count} warning signs. First: {label}',

  'empty.waiting.title': 'No one is waiting right now',
  'empty.waiting.message': 'New patients show up here by themselves as soon as they check in.',
  'empty.in_consultation.title': 'No one is with a doctor right now',
  'empty.completed.title': 'No finished visits yet',
  'empty.mine.title': 'None of your patients are in this list',
  'empty.mine.message': 'Your patients are the ones assigned to you or with you. Switch to all patients to see everyone.',

  'pagination.previous': 'Previous',
  'pagination.next': 'Next',
  'pagination.status': 'Page {page} of {total}',
} as const

export type DoctorQueueStringKey = keyof typeof doctorQueueStrings
