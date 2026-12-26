import type { Providers } from '../app/App'
import { SupabaseAdminProvider } from './SupabaseAdminProvider'
import { SupabasePublicProvider } from './SupabasePublicProvider'
import { SupabaseSessionProvider } from './SupabaseSessionProvider'

export const supabaseProviders: Providers = {
  PublicProvider: SupabasePublicProvider, SessionProvider: SupabaseSessionProvider, AdminProvider: SupabaseAdminProvider,
}
