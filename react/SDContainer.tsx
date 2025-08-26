import React, { useEffect, useState } from 'react'
import { useProduct } from 'vtex.product-context'

import { SpecialDescription } from './types/SpecialDescription'

import { _Maybe } from './functional/monads/maybe'
import { useSpecialDescription } from './hooks/useSpecialDescription'
import { SpecialDescriptionSchemaValidation } from './schema/hooks'

import { SpecialDescriptionHTML } from './pages/PDP/HTML'

const SDContainer: StorefrontFC<SpecialDescription.List> = (props) => {
  const [pageUrl, setPageUrl] = useState<string | null>(null)
  const productContext = useProduct()

  useEffect(() => {
    setPageUrl(window.location.href)
  }, [])

  const urlParams = new URLSearchParams(window.location.search)
  const template = urlParams.get('templateSD')
  const sdMock = template ? JSON.stringify({ renderBlockPdp: template }) : null

  const specialDescriptionData = _Maybe
    .of(productContext)
    .map((productContext) => productContext.product)
    .map((product) => product.properties)
    .map((properties) => properties.find(({ name }: any) => name === 'Special Description'))
    .map((property) => property.values[0])
    .map((property) => property)
    .getOrElse(sdMock)
  
  if (!specialDescriptionData) return null

  try {
    const specialDescriptionDataFormmated = SpecialDescriptionSchemaValidation(
      specialDescriptionData
    )

    const SlotBlock = useSpecialDescription({
      slotsProps: props,
      specialDescriptionData: specialDescriptionDataFormmated,
      pageUrl,
    })

    if (!SlotBlock) return null

    return <SlotBlock />
  } catch (error) {
    return <SpecialDescriptionHTML data={specialDescriptionData} />
  }
}

SDContainer.schema = {
  title: 'Special Description',
}

export default SDContainer
