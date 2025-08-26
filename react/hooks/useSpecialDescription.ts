import { SpecialDescription } from '../types/SpecialDescription'

export const useSpecialDescription = ({
  slotsProps,
  specialDescriptionData,
  pageUrl,
}: SpecialDescription.Hook) => {
  if (!specialDescriptionData) return null

  const { renderBlockPdp = 'none', onlyWorkspace = false } = specialDescriptionData
  const isWorkspace = pageUrl?.match(/--ltcommerce\.myvtex\.com/i) || pageUrl?.match(/workspace=/i)
  const blockKey = (isWorkspace && onlyWorkspace) || renderBlockPdp

  if (blockKey === 'none') return null

  const pdpBlockFinded = Object.entries(slotsProps).find(
    ([key]) => key.toLowerCase() === blockKey.toLowerCase(),
  )

  if (!pdpBlockFinded) return null

  const [, SlotBlock] = pdpBlockFinded

  return SlotBlock
}
