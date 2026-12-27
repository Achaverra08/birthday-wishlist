import { supabase } from './client'

const LAST_VISIT = 'ultima-visita'

const readLastVisit = () => { try { return localStorage.getItem(LAST_VISIT) } catch { return null } }
const saveLastVisit = (day: string) => { try { localStorage.setItem(LAST_VISIT, day) } catch { /* Sin almacenamiento solo se pierde el filtro de repetidas. */ } }

/** Cuenta una visita por navegador al día y omite al administrador. Si falla, el invitado no se entera. */
export const countVisit = async () => {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bogota' })
  if (readLastVisit() === today) return
  try {
    const { data } = await supabase.auth.getSession()
    if (data.session) return
    const { error } = await supabase.rpc('count_visit')
    if (error) throw error
    saveLastVisit(today)
  } catch (error) {
    console.error(error)
  }
}
