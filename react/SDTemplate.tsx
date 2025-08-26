import React from 'react'

import { _match } from './functional/functions/match/match'

import DEFAULT, { DefaultProps } from './pages/PDP/Default'

export interface ISDTemplate {
  componentType?: string
}

const SDTemplate = ({ componentType = 'default', ...props }: ISDTemplate) => {
  return _match(componentType)
    .with('default', () => <DEFAULT.COMPONENT {...props as DefaultProps} />)
    ._(() => null)
    .exec()
}

SDTemplate.getSchema = ({ componentType = 'default' }: ISDTemplate) => {
  return _match(componentType)
    .with('default', () => DEFAULT.SCHEMA)
    ._(() => {})
    .exec()
}

export default SDTemplate
