



'use server';

import slugify from 'slugify';
import { v4 as uuid } from 'uuid';
import { CategoriesWithProductsResponse } from '@/app/admin/categories/categories.types';
import {
    CreateCategorySchemaServer,
    UpdateCategorySchema,
    // UpdateCategorySchema,
} from '@/app/admin/categories/create-category.schema';
import { createClient } from '@/supabase/server';
// import { revalidatePath } from 'next/cache';
const supabase = createClient();

export const getCategoriesWithProducts =
    async (): Promise<CategoriesWithProductsResponse> => {
        const supabase = createClient();
        const { data, error } = await (await supabase)
            .from('category')
            .select('* , products:product(*)')
            .returns<CategoriesWithProductsResponse>();

        if (error) throw new Error(`Error fetching categories: ${error.message}`);

        return data || [];
    };





// export const imageUploadHandler = async (formData: FormData) => {
//     console.log('HANDLER CALLED');

//     const fileEntry = formData.get('file');
//     console.log('FILE ENTRY RAW:', fileEntry);

//     if (!fileEntry) {

//         throw new Error('Expected a file');
//     }

//     console.log('VALID FILE');




//     const supabase = createClient();
//     if (!formData) return;
//     // const fileEntry = formData.get('file');

//     // if (!(fileEntry instanceof File)) throw new Error('Expected a file');
//     if (!fileEntry) {
//         throw new Error('No file received');
//     }
//     const fileName = fileEntry.name;
//     // const fileName = `${Date.now()}-${fileEntry.name}`;
//     // const fileName = `${uuid()}-${fileEntry.name}`;
//     // console.log('FILE ENTRY:', fileEntry);
//     // console.log('IS FILE:', fileEntry instanceof File);
//     // console.log('NAME:', fileEntry?.name);
//     // console.log('SIZE:', fileEntry?.size);

//     try {
//         const { data, error } = await (await supabase).storage
//             .from('app-images')
//             .upload(fileName, fileEntry, {
//                 cacheControl: '3600',
//                 upsert: false,
//             });

//         if (error) {
//             console.error('Error uploading image:', error);
//             throw new Error('Error uploading image');
//         }


//         const {
//             data: { publicUrl },
//         } = (await supabase).storage.from('app-images').getPublicUrl(data.path);
//         console.log(publicUrl)
//         console.log(data.path)

//         return publicUrl;
//     } catch (error: any) {
//         // console.error('RAW ERROR:', error);
//         // console.error('MESSAGE:', error?.message);
//         // console.error('DETAILS:', error?.details);
//         // console.error('HINT:', error?.hint);
//         // console.error('CODE:', error?.code);

//         throw new Error(error?.message || 'Unknown upload error');
//     }
// };














export const imageUploadHandler = async (formData: FormData) => {
    const supabase = createClient();

    const file = formData.get('file') as File;

    if (!file) throw new Error('No file');

    const fileName = `${crypto.randomUUID()}-${file.name}`;

    const { data, error } = await (await supabase).storage
        .from('app-images')
        .upload(fileName, file);

    if (error) throw new Error(error.message);

    const {
        data: { publicUrl },
    } = (await supabase).storage.from('app-images').getPublicUrl(data.path);

    return publicUrl;
};
























export const createCategory = async ({
    imageUrl,
    name,
}: CreateCategorySchemaServer) => {
    const supabase = createClient();
    const slug = slugify(name, { lower: true });

    const { data, error } = await (await supabase).from('category').insert({
        name,
        imageUrl,
        slug,
    });

    if (error) throw new Error(`Error creating category: ${error.message}`);

    // revalidatePath('/admin/categories');

    return data;
};
export const updateCategory = async ({ imageUrl, name, slug }: UpdateCategorySchema) => {
    const { data, error } = await (await supabase).from('category').update({ name, imageUrl }).match({ slug })
    if (error) throw new Error(`error, ${error.message}`)
    return data
}
// export const deleteCategory = async (id: number) => {
//     const { error }: any = (await supabase).from('category').delete().match({ id })
//     if (error) throw new Error(`error deleting ${error.message}`)
// }
export const deleteCategory = async (id: number) => {
    const { data, error } = await (await supabase)
        .from('category')
        .delete()
        .eq('id', id)
        .select();

    if (error) {
        throw new Error(`Error deleting: ${error.message}`);
    }

    if (!data || data.length === 0) {
        throw new Error('Delete failed (RLS or row not found)');
    }

    return data;
};
// export const getCategoryData = async () => {
//     const { data, error }: any = (await supabase).from('category').select('name, products:product(id)')
//     if (error) { throw new Error(`error fetching data ${error.message}`) }
//     // const categoryData = data.map((category: { name: string; products: { id: number }[] }) => ({
//     //     name: category.name,
//     //     products: category.products.length
//     // }))
//     const categoryData = data?.map(
//         (category: { name: string; products: { id: number }[] }) => ({
//             name: category.name,
//             products: category.products.length,
//         })
//     );
//     return categoryData
// }

export const getCategoryData = async () => {
    const supabase = createClient();
    const { data, error } = await (await supabase)
        .from('category')
        .select('name, products:product(id)');

    if (error) throw new Error(`Error fetching category data: ${error.message}`);

    const categoryData = data.map(
        (category: { name: string; products: { id: number }[] }) => ({
            name: category.name,
            products: category.products.length,
        })
    );

    return categoryData;
};