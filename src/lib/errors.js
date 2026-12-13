export function isAuthError(error) {
  return error?.status === 401 || ['PGRST301', 'PGRST302', 'PGRST303'].includes(error?.code)
}
