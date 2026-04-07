// import { z } from 'zod'
// export const createOrUpdateProductSchema = z.object({
//     title: z.string().min(1, { message: 'Title is required' }),
//     price: z.string().min(1, { message: 'price is required' }),
//     maxQuantity: z.string().min(1, { message: 'maxQuantity is required' }),
//     category: z.string().min(1, { message: 'Category is required' }),

//     heroImage: z
//         .any()
//         .refine((file) => file instanceof FileList && file.length > 0, "Hero image is required")
//         .transform((file) => file[0] as File), // Transform FileList to single File
//     images: z
//         .any()
//         .refine((files) => files instanceof FileList && files.length > 0, "At least one image is required")
//         .transform((files) => Array.from(files as FileList)), // Transform
//     intent: z
//         .enum(['create', 'update'], {
//             message: 'Intent must be either create or update',
//         })
//         .optional(),
//     slug: z.string().optional(),
// });
// export type CreateOrUpdateProductSchema = z.infer<typeof createOrUpdateProductSchema>
// export const createProductSchemaServer = z.object({
//     title: z.string().min(1, { message: 'Title is required' }),
//     price: z.number().positive({ message: 'price is required' }),
//     maxQuantity: z.number().positive({ message: 'maxQuantity is required' }),
//     category: z.number().positive({ message: 'Category is required' }),
//     heroImage: z.string().url({ message: 'Hero image is required' }),
//     images: z.array(z.string().url({ message: 'Images are required' })),
// });
// export type CreateProductSchemaServer = z.infer<typeof createProductSchemaServer>


// export type CreateOrUpdateProductInput = z.input<typeof createOrUpdateProductSchema>;
// export type CreateOrUpdateProductOutput = z.output<typeof createOrUpdateProductSchema>;


import { z } from 'zod';

export const createOrUpdateProductSchema = z.object({
    title: z.string().min(1),
    price: z.string(),
    maxQuantity: z.string(),
    category: z.string(),

    heroImage: z
        .any()
        .refine((f) => f instanceof FileList && f.length > 0)
        .transform((f) => f[0] as File),

    images: z
        .any()
        .refine((f) => f instanceof FileList && f.length > 0)
        .transform((f) => Array.from(f as FileList)),

    intent: z.enum(['create', 'update']).optional(),
    slug: z.string().optional(),
});

export const createProductSchemaServer = z.object({
    title: z.string(),
    price: z.number(),
    maxQuantity: z.number(),
    category: z.number(),
    heroImage: z.string(),
    images: z.array(z.string()),
});
export type CreateProductSchemaServer = z.infer<typeof createProductSchemaServer>