export const env = {
  JWT_SECRET: process.env.JWT_SECRET || "your-super-secret-jwt-key-change-this-in-production",
  GOOGLE_PLACES_API_KEY: process.env.GOOGLE_PLACES_API_KEY,
  GOOGLE_GEOCODING_API_KEY: process.env.GOOGLE_GEOCODING_API_KEY,
  GOOGLE_ANALYTICS_ID: process.env.GOOGLE_ANALYTICS_ID,
  NODE_ENV: process.env.NODE_ENV || "development",
  VERCEL_URL: process.env.VERCEL_URL,
} as const

// Validate required environment variables
if (!env.JWT_SECRET) {
  console.warn("JWT_SECRET is not set. Using default value. Please set this in production.")
}

export function getBaseUrl() {
  if (env.VERCEL_URL) {
    return `https://${env.VERCEL_URL}`
  }
  return "http://localhost:3000"
}
