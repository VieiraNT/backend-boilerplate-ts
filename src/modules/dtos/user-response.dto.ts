export const userResponseSelect = (includePassword = false) => ({
  id: true,
  name: true,
  email: true,
  ...(includePassword && { password: true }),
})