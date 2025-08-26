import { $isObject } from '../common'

export const $copy = <T extends object>(object: T): T => {
  if (!$isObject(object)) return object

  if (Array.isArray(object)) return object
  const copy: Record<string, any> = {}
  const keys = Object.keys(object)
  keys.forEach((key: string) => {
    if (Object.prototype.hasOwnProperty.call(object, key)) {
      const hasKey = !(Object.keys(object).length === 0)
      if (hasKey) {
        const element: object = (object as Record<string, any>)[key]
        copy[key] = $copy(element)
      }
    }
  })
  return copy as T
}
