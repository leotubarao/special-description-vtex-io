import React from 'react'
import classNames from 'classnames'
import { useCssHandles } from 'vtex.css-handles'

import { PictureImage as PictureImageType } from '../../types/components/PictureImage'

import './PictureImage.css'

type IPictureImageProps = React.HTMLAttributes<HTMLPictureElement> & PictureImageType.Props

const CSS_HANDLES = ['PictureImageContainer', 'PictureImageItem', 'PictureImageFullWidth'] as const

export const PictureImage: React.FC<IPictureImageProps> = ({
  src,
  variations,
  alt,
  fullWidth,
  className,
  ...rest
}) => {
  if (!src) return null

  const styles = useCssHandles(CSS_HANDLES)

  return (
    <picture
      className={classNames({
        [styles.PictureImageContainer]: true,
        [styles.PictureImageFullWidth]: fullWidth,
        [className as string]: !!className,
      })}
      {...rest}
    >
      {variations?.length
        ? variations.map(({ src, media, size }: PictureImageType.Item, index: number) => (
            <source key={index} srcSet={src} media={`(${media}-width: ${size})`} />
          ))
        : null}

      <img className={styles.PictureImageItem} src={src} alt={alt} />
    </picture>
  )
}
