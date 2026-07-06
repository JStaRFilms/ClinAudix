export default function handler(_request, response) {
  response.status(200).json({ ok: true, databaseConfigured: Boolean(process.env.DATABASE_URL) });
}
