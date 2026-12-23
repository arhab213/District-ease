import { z } from 'zod'
const id = z
  .string()
  .length(24)
  .regex(/^[0-9a-fA-F]{24}$/);


const location = z.object({
    latitude: z.string().nullable() ,
    longitude: z.string().nullable() 
})

const district = z.object({
    code: z.string(),
    name: z.string()
})

export const PostSchema = z.object({
    location,
    district,
    id,
    postNumber : z.string(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
    electricalCells: z.array(id),
    protectionCells: z.array(id),
    address:z.string()
})

export type Post = z.infer<typeof PostSchema>