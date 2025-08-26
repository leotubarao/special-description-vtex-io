import React from 'react'
import classNames from 'classnames'
import { useCssHandles } from 'vtex.css-handles'

import { IDefault } from '../../types'

import { useSpecialDescriptionUtils } from '../../utils'
import CSS_HANDLES from '../../handles'

import { PictureImage } from '../../../../../components/PictureImage'

interface ArticleProps {
  article: IDefault.Article[] | null
}

export const Article: React.FC<ArticleProps> = ({ article }) => {
  const css = useCssHandles(CSS_HANDLES)
  const { order } = useSpecialDescriptionUtils()

  return (
    <>
      {article?.map((currentArticle) => (
        <div
          className={classNames({
            [css['default-sd-pdp--article']]: true,
            [css['default-sd-pdp--spaceTop']]: currentArticle.spaceTop,
            [css['default-sd-pdp--article--reverse']]: currentArticle.reverse,
          })}
          {...order(currentArticle.order)}
        >
          {currentArticle.spaceTop}
          <PictureImage
            className={css['default-sd-pdp--article--picture']}
            {...currentArticle.picture}
          />

          <div className={css['default-sd-pdp--article--content']}>
            <h2
              className={css['default-sd-pdp--article--title']}
              dangerouslySetInnerHTML={{ __html: currentArticle.title }}
            />

            {currentArticle.description && (
              <p
                className={css['default-sd-pdp--article--description']}
                dangerouslySetInnerHTML={{ __html: currentArticle.description }}
              />
            )}
          </div>
        </div>
      ))}
    </>
  )
}
