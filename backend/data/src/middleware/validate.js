/** zod schema se req.body check karo; ghalat ho to 400 aur field-wise errors. */
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) {
    const fields = {}
    for (const issue of result.error.issues) fields[issue.path.join('.') || 'body'] ??= issue.message
    return res.status(400).json({ error: Object.values(fields)[0], fields })
  }
  req.body = result.data
  next()
}
