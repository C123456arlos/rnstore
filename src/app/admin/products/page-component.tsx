'use client'

import { FC, Key, useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { v4 as uuid } from 'uuid';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { ProductsWithCategoriesResponse } from '@/app/admin/products/products.types';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Category } from '@/app/admin/categories/categories.types';
import {
    // CreateOrUpdateProductInput,
    createOrUpdateProductSchema,
    // CreateOrUpdateProductSchema,
} from '@/app/admin/products/schema';
import { imageUploadHandler } from '@/actions/categories';
import {
    createProduct,
    deleteProduct,
    // updateProduct,
} from '@/actions/products';
import { ProductForm } from '@/app/admin/products/product-form';
import { ProductTableRow } from '@/app/admin/products/product-table-row';

type Props = {
    categories: Category[]
    productsWithCategories: ProductsWithCategoriesResponse
}
export const ProductPageComponent: FC<Props> = ({
    categories, productsWithCategories
}) => {
    // @ts-ignore
    const [currentProduct, setCurrentProduct] = useState<createOrUpdateProductSchema | null>(null)
    const [isProductModalOpen, setIsProductModalOpen] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    // @ts-ignore
    const form = useForm<CreateOrUpdateProductSchema>({
        // const form = useForm<CreateOrUpdateProductInput, any, CreateOrUpdateProductOutput>({
        resolver: zodResolver(createOrUpdateProductSchema),
        defaultValues: {
            title: '',
            category: undefined,
            price: undefined,
            maxQuantity: undefined,
            heroImage: undefined,
            images: undefined,
            intent: 'create'
        }
    })
    const router = useRouter()













    const productCreateUpdateHandler = async (data: any) => {
        const { category, images, maxQuantity, price, title, heroImage } = data;

        const uploadFile = async (file: File) => {
            const formData = new FormData();
            formData.append('file', file);
            return imageUploadHandler(formData);
        };

        let heroImageUrl: string;
        let imageUrls: string[];

        try {
            heroImageUrl = await uploadFile(heroImage);
        } catch {
            toast.error('Hero upload failed');
            return;
        }

        try {
            imageUrls = await Promise.all(images.map(uploadFile));
        } catch {
            toast.error('Images upload failed');
            return;
        }

        await createProduct({
            title,
            category: Number(category),
            price: Number(price),
            maxQuantity: Number(maxQuantity),
            heroImage: heroImageUrl,
            images: imageUrls,
        });

        form.reset({
            title: '',
            category: '',
            price: '',
            maxQuantity: '',
            heroImage: undefined,
            images: [],
        });

        router.refresh();
        setIsProductModalOpen(false);
        toast.success('Product created');
    };






































    // const productCreateUpdateHandler = async (data: CreateOrUpdateProductSchema) => {
    //     const { category, images, maxQuantity, price, title, heroImage, slug, intent = 'create' } = data;

    //     const uploadFile = async (file: File) => {
    //         const uniqueId = uuid();
    //         const fileName = `product/product-${uniqueId}-${file.name}`;
    //         const formData = new FormData();
    //         formData.append('file', file, fileName);
    //         return imageUploadHandler(formData);
    //     };

    //     let heroImageUrl: string | undefined;
    //     // const heroImageUrl = await uploadFile(heroImage as File);
    //     let imageUrls: string[] = [];
    //     // const imageUrls = await Promise.all(
    //     //     images.map((file: File) => uploadFile(file))
    //     // );
    //     // FIX 1: Safe handling for heroImage (Convert FileList to File if needed)
    //     if (heroImage) {
    //         const fileToUpload = heroImage instanceof FileList ? heroImage[0] : heroImage;
    //         try {
    //             heroImageUrl = await uploadFile(fileToUpload);
    //         } catch (error) {
    //             toast.error('Error uploading hero image');
    //             return;
    //         }
    //     }

    //     // FIX 2: images is ALREADY an Array thanks to Zod .transform()
    //     if (images && images.length > 0) {
    //         try {
    //             const imagesPromises = images.map((file: File) => uploadFile(file));
    //             imageUrls = await Promise.all(imagesPromises);
    //         } catch (error) {
    //             toast.error('Error uploading product images');
    //             return;
    //         }
    //     }

    //     // ... rest of your switch logic














    //     switch (intent) {
    //         case 'create': {
    //             if (heroImageUrl && imageUrls.length > 0) {
    //                 await createProduct({
    //                     category: Number(category),
    //                     images: imageUrls,
    //                     heroImage: heroImageUrl,
    //                     maxQuantity: Number(maxQuantity),
    //                     price: Number(price),
    //                     title
    //                 })
    //                 router.refresh()
    //                 setIsProductModalOpen(false)
    //                 toast.success('product created')
    //                 form.reset()
    //             }
    //             break;
    //         }
    //         case 'update': {
    //             if (heroImageUrl && imageUrls.length > 0 && slug) {
    //                 await updateProduct({
    //                     category: Number(category),
    //                     heroImage: heroImageUrl!,
    //                     imagesUrl: imageUrls,
    //                     maxQuantity: Number(maxQuantity),
    //                     price: Number(price),
    //                     title,
    //                     slug
    //                 })
    //                 form.reset()
    //                 router.refresh()
    //                 setIsProductModalOpen(false)
    //                 toast.success('products updated')
    //             }
    //             break;
    //         }
    //         default:
    //             console.error('invalid intent')
    //     }
    // }
    const deleteProductHandler = async () => {
        if (currentProduct?.slug) {
            await deleteProduct(currentProduct.slug)
            router.refresh()
            toast.success('product deleted')
            setIsDeleteModalOpen(false)
            setCurrentProduct(null)
        }
    }
    return (
        <main className='grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8'>
            <div className='container mx-auto p-4'>
                <div className='flex justify-between items-center mb-4'>
                    <h1 className='text-2xl font-bold'>
                        Product management
                    </h1>
                    <Button onClick={() => { setCurrentProduct(null); setIsProductModalOpen(true) }}>
                        <PlusIcon className='mr-2 h-4 w-4 '></PlusIcon>add product
                    </Button>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>title</TableHead>
                            <TableHead>category</TableHead>
                            <TableHead>price</TableHead>
                            <TableHead>max Quantity</TableHead>
                            <TableHead>hero image</TableHead>
                            <TableHead>product images</TableHead>
                            <TableHead>actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {
                            productsWithCategories?.map(product => (
                                <ProductTableRow setIsProductModalOpen={setIsProductModalOpen} key={product.id}
                                    product={product} setCurrentProduct={setCurrentProduct} setIsDeleteModalOpen={setIsDeleteModalOpen}></ProductTableRow>
                            ))
                        }
                    </TableBody>
                </Table>
                <ProductForm form={form} onSubmit={productCreateUpdateHandler} categories={categories}
                    isProductModalOpen={isProductModalOpen} setIsProductModalOpen={setIsProductModalOpen}
                    defaultValues={currentProduct}></ProductForm>
                <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>delete product</DialogTitle>
                        </DialogHeader>
                        <p>delete this {currentProduct?.title}</p>
                        <DialogFooter>
                            <Button variant={'destructive'} onClick={deleteProductHandler}>delete</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </main>
    )
}

