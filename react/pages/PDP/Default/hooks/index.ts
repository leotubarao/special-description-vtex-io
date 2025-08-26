import { useContext } from 'react'

import { IDefault } from '../types'

import { DefaultTemplateContext } from '../context'

export function useDefaultTemplate(): IDefault.State {
  const context = useContext(DefaultTemplateContext)

  if (!context) throw new Error('useDefaultTemplate must be within an DefaultTemplateContext.')

  return context
}
