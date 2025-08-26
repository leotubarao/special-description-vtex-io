import MODULES_SCHEMA from '../../../schema/siteEditor/modules'

const constants = {
  order: MODULES_SCHEMA.ORDER,
  spaceTop: MODULES_SCHEMA.SPACE_TOP,
}

export default {
  title: 'Default Template',
  type: 'object',
  properties: {
    bannerHero: {
      title: 'Banner Hero',
      type: 'array',
      maxItems: 1,
      items: {
        type: 'object',
        properties: {
          __editorItemTitle: {
            title: 'Referência do bloco',
            type: 'string',
            default: 'Banner Hero Item',
          },
          ...constants,
          picture: {
            ...MODULES_SCHEMA.PICTURE,
            title: 'Imagem',
          },
        },
      },
      required: ['picture'],
    },
    article: {
      title: 'Artigos',
      type: 'array',
      items: {
        type: 'object',
        properties: {
          __editorItemTitle: {
            title: 'Referência do bloco',
            type: 'string',
            default: 'Artigo 00',
          },
          ...constants,
          reverse: {
            title: 'Inverter ordem',
            description: 'Inverte a ordem do artigo apenas no desktop',
            type: 'boolean',
            default: false,
            widget: {
              'ui:widget': 'checkbox',
              'ui:options': {
                inline: true,
              },
            },
          },
          picture: {
            ...MODULES_SCHEMA.PICTURE,
            title: 'Imagem',
          },
          title: {
            title: 'Título',
            type: 'string',
          },
          description: {
            title: 'Descrição',
            type: 'string',
            multiLine: true,
            widget: {
              'ui:widget': 'textarea',
            },
          },
        },
      },
      required: ['title', 'picture'],
    },
  },
}
