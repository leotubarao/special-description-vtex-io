import { CSSProperties, useCallback } from 'react'
import { IDefault } from './types'
import { _Maybe } from '../../../functional/monads/maybe'

export function useSpecialDescriptionUtils() {
  const style = useCallback(
    (style: CSSProperties) =>
      style && {
        style: style,
      },
    [],
  )

  const order = useCallback(
    (order?: number) =>
      style({
        order,
      }),
    [style],
  )

  const colorStyle = useCallback(
    (color: string, backgroundColor?: string) =>
      style({
        backgroundColor,
        color,
      }),
    [style],
  )

  return {
    style,
    order,
    colorStyle,
  }
}

function getProperties<T = unknown>(props: T): T | null {
  return _Maybe
    .of(props)
    .map((items: Array<typeof props>) => items.length && items)
    .getOrElse(null)
}

export function useSpecialDescriptionState(props: IDefault.Props): IDefault.State {
  const { bannerHero, article }: IDefault.State = {
    bannerHero: getProperties(props.bannerHero),
    article: getProperties(props.article),
  }

  return {
    bannerHero,
    article,
  }
}
