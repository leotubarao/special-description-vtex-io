import { z } from 'zod'

export const SpecialDescriptionSchema = z.object({
  renderBlockPdp: z.string(),
  onlyWorkspace: z.string().optional(),
})

type SpecialDescriptionConfiguration = z.infer<typeof SpecialDescriptionSchema>

export const SpecialDescriptionSchemaValidation = (
  content: string,
): SpecialDescriptionConfiguration => {
  return z
    .string()
    .transform((_, ctx) => {
      try {
        return JSON.parse(content)
      } catch (error) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'invalid json',
        })

        return z.never
      }
    })
    .pipe(SpecialDescriptionSchema)
    .parse(content)
}
