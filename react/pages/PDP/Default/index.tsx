import classNames from 'classnames'
import { useCssHandles } from 'vtex.css-handles'

import { IDefault } from './types'

import { useSpecialDescriptionState } from './utils'
import CSS_HANDLES from './handles'
import DEFAULT_SCHEMA from './schema'

import COMPONENTS from './components'

import './styles/Default.css'

export type DefaultProps = IDefault.Props

export const Default: StorefrontFC<DefaultProps> = (props) => {
  const specialDescriptionId = `${props.specialDescriptionId}--container`
  const css = useCssHandles([...CSS_HANDLES, specialDescriptionId])

  const { bannerHero, article } = useSpecialDescriptionState(props)

  return (
    <div className={classNames(css['default-sd-pdp--container'], css[specialDescriptionId])}>
      <COMPONENTS.BANNER_HERO bannerHero={bannerHero} />
      <COMPONENTS.ARTICLE article={article} />
    </div>
  )
}

export default {
  COMPONENT: Default,
  SCHEMA: DEFAULT_SCHEMA,
}
