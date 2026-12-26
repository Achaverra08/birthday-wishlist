import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from './client'

export interface GiftChange { gift_id: string; is_available: boolean }

/** Carga datos, los refresca cuando cambia un regalo y se pone al día al volver a la pestaña o reconectar. */
export const useLiveData = <T>(load: () => Promise<T>, applyChange?: (data: T, change: GiftChange) => T) => {
  const [data, setData] = useState<T | null>(null)
  const [failed, setFailed] = useState(false)
  const latest = useRef(0)

  const refresh = useCallback(async () => {
    const turn = ++latest.current
    try {
      const next = await load()
      if (turn === latest.current) { setData(next); setFailed(false) }
    } catch (error) {
      console.error(error)
      if (turn === latest.current) setFailed(true)
    }
  }, [load])

  useEffect(() => {
    void refresh()
    const refreshIfVisible = () => { if (document.visibilityState === 'visible') void refresh() }
    document.addEventListener('visibilitychange', refreshIfVisible)
    const channel = supabase.channel('wishlist', { config: { private: true } })
      .on('broadcast', { event: 'gift_changed' }, ({ payload }) => {
        if (applyChange) setData((current) => current && applyChange(current, payload as GiftChange))
        void refresh()
      })
    void supabase.realtime.setAuth().then(() => channel.subscribe((status) => { if (status === 'SUBSCRIBED') void refresh() }))
    return () => {
      document.removeEventListener('visibilitychange', refreshIfVisible)
      void supabase.removeChannel(channel)
    }
  }, [refresh, applyChange])

  return { data, failed, refresh }
}
