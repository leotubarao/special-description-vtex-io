const OTHERS = [
  'default-sd-pdp--container',
  'default-sd-pdp--spaceTop',
  'default-sd-pdp--picture',
]

const BANNER_HERO = [
  'default-sd-pdp--banner-hero',
]

const ARTICLE = [
  'default-sd-pdp--article',
  'default-sd-pdp--article--reverse',
  'default-sd-pdp--article--picture',
  'default-sd-pdp--article--content',
  'default-sd-pdp--article--title',
  'default-sd-pdp--article--description',
]

export default [...BANNER_HERO, ...ARTICLE, ...OTHERS] as const