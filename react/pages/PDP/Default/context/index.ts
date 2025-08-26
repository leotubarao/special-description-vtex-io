import { createContext } from 'react'

import { IDefault } from '../types'

export const DefaultTemplateContext = createContext<IDefault.State>(
  {} as IDefault.State
)
