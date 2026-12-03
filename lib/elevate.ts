// Current Elevate edition, promoted in the homepage hero, the flagship section
// and the host city's chapter page. Update here when the next edition is announced.
// Until it's added as a dated event in the admin, it's shown from this config as an
// upcoming "date to be revealed" card; once a flagship event for this city in the
// edition's year exists (upcoming or already held), that event is shown instead.
export const ELEVATE_CURRENT = {
  name: "Elevate '26",
  edition: 'Trivandrum Edition',
  city: 'TRIVANDRUM',
  url: 'https://elevate26tvm.hrevolve.org',
  theme: 'Future Ready Workplaces',
  tagline: 'Where Human Potential Meets Intelligent Technology',
  venue: 'Travancore Hall, Park Centre, Technopark Phase 1',
  dateLabel: 'Date to be revealed',
  status: 'Registrations opening soon',
} as const

// "Elevate '26" -> "2026"
export const ELEVATE_CURRENT_YEAR = `20${ELEVATE_CURRENT.name.match(/'(\d{2})/)?.[1] ?? ''}`

// True when a flagship event (upcoming or past) is the current edition, i.e. the
// edition has been added in the admin and the placeholder card should step aside.
// `date` is a YYYY-MM-DD / ISO string or a Date.
export function isCurrentElevateEvent(event: { isFlagship: boolean; city: string | null; date: string | Date }) {
  const date = typeof event.date === 'string' ? event.date : event.date.toISOString()
  return event.isFlagship && event.city === ELEVATE_CURRENT.city && date.startsWith(ELEVATE_CURRENT_YEAR)
}
