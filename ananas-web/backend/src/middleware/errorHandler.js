export function errorHandler(err, req, res, next) {
  const status = err.status || 500
  console.error(`[Error] ${status} — ${err.message}`)
  res.status(status).json({ error: err.message || 'Internal server error' })
}

