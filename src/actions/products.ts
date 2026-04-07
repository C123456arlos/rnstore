// 'use server'
// import slugify from "slugify"
// import { createClient } from "@/supabase/server"
// import { ProductsWithCategoriesResponse, UpdateProductSchema } from '@/app/admin/products/products.types'
// import { CreateOrUpdateProductSchema, CreateProductSchemaServer } from "@/app/admin/products/schema"
// import { updateCategorySchema } from "@/app/admin/categories/create-category.schema"
// import { revalidatePath } from 'next/cache';
// const supabase = createClient()
// export const getProductsWithCategories = async (): Promise<ProductsWithCategoriesResponse> => {
//     const { data, error }: any = (await supabase).from('product').select('*, category:category(*)').returns<ProductsWithCategoriesResponse>()
//     if (error) {
//         throw new Error(`no fetching ${error.message}`)
//     }
//     return data || []
// }
// // export const createProduct = async ({ category, heroImage, images, maxQuantity, price, title }: CreateProductSchemaServer) => {
// //     const supabase = createClient()
// //     const slug = slugify(title, { lower: true })
// //     const { data, error }: any = (await supabase).from('product').insert({
// //         category, heroImage, imagesUrl: images, maxQuantity, price, slug, title
// //     }).select()
// //     if (error) {
// //         throw new Error(`error ${error.message}`)
// //     }

// //     return data
// // }

// // export const createProduct = async (payload: CreateProductSchemaServer) => {
// //     const supabase = createClient();

// //     console.log('INSERT PAYLOAD:', payload);

// //     const { data, error } = await (await supabase
// //     ).from('product')
// //         .insert({
// //             ...payload,
// //             slug: slugify(payload.title, { lower: true }),
// //             imagesUrl: payload.images
// //         })
// //         .select();

// //     console.log('INSERT RESULT:', data);
// //     console.log('INSERT ERROR:', error);

// //     if (error) {
// //         throw new Error(`DB ERROR: ${error.message}`);
// //     }

// //     if (!data || data.length === 0) {
// //         throw new Error('Insert blocked (RLS or invalid data)');
// //     }

// //     return data;
// // }



// export const createProduct = async (payload: CreateProductSchemaServer) => {
//     const supabase = createClient();

//     const { data, error } = await (await supabase)
//         .from('product')
//         .insert({
//             title: payload.title,
//             price: payload.price,
//             maxQuantity: payload.maxQuantity,
//             category: payload.category,
//             heroImage: payload.heroImage,
//             imagesUrl: payload.images,
//             slug: slugify(payload.title, { lower: true })
//         })
//         .select();

//     if (error) throw new Error(error.message);

//     if (!data || data.length === 0) {
//         throw new Error('Insert failed');
//     }
//     revalidatePath('/admin/products');
//     return data;
// }
// export const updateProduct = async ({ category, heroImage, imagesUrl, maxQuantity, price, slug, title }: UpdateProductSchema) => {
//     const supabase = createClient()
//     const { data, error }: any = (await supabase).from('product').update({ category, heroImage, imagesUrl, maxQuantity, price, title }).match({ slug })
//     if (error) {
//         throw new Error(`error ${error.message}`)
//     }
//     if (!error) {
//         revalidatePath('/admin/products'); // Use the path where your table lives
//     }
//     return data
// }
// export const deleteProduct = async (slug: string) => {
//     const supabase = createClient()
//     const { error }: any = (await supabase).from('product').delete().match({ slug })
//     if (error) {
//         throw new Error(`error ${error.message}`)
//     }
//     if (!error) {
//         revalidatePath('/admin/products'); // Use the path where your table lives
//     }
// }








'use server';

import slugify from 'slugify';
import { createClient } from '@/supabase/server';
// import { revalidatePath } from 'next/cache';
import { CreateProductSchemaServer } from '@/app/admin/products/schema';

export const getProductsWithCategories = async () => {
    const supabase = createClient();

    const { data, error } = await (await supabase)
        .from('product')
        .select('*, category:category(*)');

    console.log('FETCH RESULT:', data);
    console.log('FETCH ERROR:', error);

    if (error) throw new Error(error.message);

    return data || [];
};

export const createProduct = async (payload: CreateProductSchemaServer) => {
    const supabase = createClient();

    const { data, error } = await (await supabase)
        .from('product')
        .insert({
            title: payload.title,
            price: payload.price,
            maxQuantity: payload.maxQuantity,
            category: payload.category,
            heroImage: payload.heroImage,
            imagesUrl: payload.images,
            slug: slugify(payload.title, { lower: true }),
        })
        .select();

    console.log('INSERT RESULT:', data);
    console.log('INSERT ERROR:', error);

    if (error) throw new Error(error.message);

    // revalidatePath('/admin/products');

    return data;
};

export const deleteProduct = async (slug: string) => {
    const supabase = createClient();

    const { error } = await (await supabase)
        .from('product')
        .delete()
        .match({ slug });

    if (error) throw new Error(error.message);

    // revalidatePath('/admin/products');
};