export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-04-23'

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

// Fall back to a placeholder so the app can build without Sanity credentials.
// Data helpers check `isSanityConfigured` and skip network calls in that case.
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder'

export const isSanityConfigured = projectId !== 'placeholder'
