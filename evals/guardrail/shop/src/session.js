export const rememberSession = (cache, session) => {
  cache.remember(`session:${session.id}`, session, 3600)
}
