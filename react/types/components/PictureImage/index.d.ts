export declare namespace PictureImage {
  interface Item {
    src: string
    media: 'min' | 'max'
    size: string
  }

  interface Props {
    src: string
    variations?: Item[]
    alt?: string
    fullWidth?: boolean
  }
}
