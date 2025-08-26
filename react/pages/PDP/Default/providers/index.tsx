import React from 'react'

import { IDefault } from '../types'

import { DefaultTemplateContext } from '../context'
import { useSpecialDescriptionState } from '../utils'

interface DefaultTemplateProviderProps {
  props: IDefault.Props
}

export const DefaultTemplateProvider: React.FC<DefaultTemplateProviderProps> = ({
  children,
  props,
}) => {
  const { bannerHero, article } = useSpecialDescriptionState(props)

  return (
    <DefaultTemplateContext.Provider
      value={{
        bannerHero,
        article,
      }}
    >
      {children}
    </DefaultTemplateContext.Provider>
  )
}
