export function getBaseUrl() {
  // produção no Vercel
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  // local
  return process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
}
