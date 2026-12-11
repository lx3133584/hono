import type { JwkVariables } from './jwk'
export { jwk } from './jwk'
export type { JwkVariables }
import type {} from '../..'

declare module '../..' {
  interface ContextVariableMap extends JwkVariables<unknown> {}
}
