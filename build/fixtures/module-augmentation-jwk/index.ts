import { Hono } from 'hono'
import 'hono/jwk'

// The JWK middleware sets `jwtPayload` at runtime and must augment
// `ContextVariableMap` itself. This fixture imports ONLY `hono/jwk` (not
// `hono/jwt`), so the augmentation cannot be masked by the JWT middleware's.
export const app = new Hono().get('/', (c) => {
  const jwtPayload: unknown = c.get('jwtPayload')
  return c.json({ jwtPayload: !!jwtPayload })
})
