import React from 'react'
import classNames from 'classnames'
import { useCssHandles } from 'vtex.css-handles'

import { IDefault } from '../../types'

import { useSpecialDescriptionUtils } from '../../utils'
import CSS_HANDLES from '../../handles'

import { PictureImage } from '../../../../../components/PictureImage'

interface BannerHeroProps {
  bannerHero: IDefault.BannerHero[] | null
}

export const BannerHero: React.FC<BannerHeroProps> = ({ bannerHero }) => {
  const css = useCssHandles(CSS_HANDLES)
  const { order } = useSpecialDescriptionUtils()

  return (
    <>
      {bannerHero?.map((currentBannerHero) => (
        <div
          className={classNames({
            [css['default-sd-pdp--bannerHero']]: true,
            [css['default-sd-pdp--spaceTop']]: currentBannerHero.spaceTop,
          })}
          {...order(currentBannerHero.order)}
        >
          <PictureImage className={css['default-sd-pdp--picture']} {...currentBannerHero.picture} />
        </div>
      ))}
    </>
  )
}
