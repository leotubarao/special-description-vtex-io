import React from 'react'
import classNames from 'classnames'
import parse from 'html-react-parser'

import styles from './styles.css'

export type SpecialDescriptionHTMLProps = {
  data: string
}

export const SpecialDescriptionHTML: React.FC<SpecialDescriptionHTMLProps> = ({ data }) => {
  if (!data) return null

  return (
    <div className={classNames('SpecialDescriptionHTML', styles.SpecialDescriptionHTML)}>
      {parse(data)}
    </div>
  )
}
