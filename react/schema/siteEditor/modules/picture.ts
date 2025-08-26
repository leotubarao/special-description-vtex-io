export const picture = {
  title: 'Imagem',
  type: 'object',
  properties: {
    src: {
      title: 'Imagem',
      type: 'string',
      widget: {
        'ui:widget': 'image-uploader',
      },
    },
    variations: {
      title: 'Variações de Imagem',
      type: 'array',
      items: {
        type: 'object',
        properties: {
          src: {
            title: 'Imagem',
            type: 'string',
            widget: {
              'ui:widget': 'image-uploader',
            },
          },
          media: {
            title: 'Tipo de mídia',
            type: 'string',
            enum: ['min', 'max'],
          },
          size: {
            title: 'Tamanho da imagem (ex.: 800x600)',
            type: 'string',
          },
        },
        required: ['src', 'media', 'size'],
      },
    },
    alt: {
      title: 'Texto alternativo (alt)',
      type: 'string',
    },
    fullWidth: {
      title: 'Imagem em largura total?',
      type: 'boolean',
      default: false,
      widget: {
        'ui:widget': 'checkbox',
        'ui:options': {
          inline: true,
        },
      },
    },
  },
  required: ['src'],
}
