import { PictureImage } from '../../../types/components/PictureImage'

export namespace IDefault {
  type HexColor = {
    bgColor: string
    color: string
  }

  type Constants = {
    order?: number
    spaceTop?: boolean
  }

  interface Article extends Constants {
    reverse?: boolean
    picture: PictureImage.Props
    title: string
    description?: string
  }

  interface BannerHero extends Constants {
    picture: PictureImage.Props
  }

  interface Props {
    specialDescriptionId: string
    bannerHero: BannerHero[] | null
    article: Article[] | null
  }

  type State = Omit<Props, 'specialDescriptionId'>
}
