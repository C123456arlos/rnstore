import { ProductWithCategory } from "../products/products.types"


export type Category = {
    created_at: string
    id: number
    imageUrl: string
    name: string
    slug: string
}

export type CategoryWithProducts = {
    created_at: string;
    id: number;
    imageUrl: string;
    name: string;
    products: ProductWithCategory[];
    slug: string;
    image: any
};
export type CategoriesWithProductsResponse = CategoryWithProducts[]




// export type Category = {
//     created_at: string;
//     id: number;
//     imageUrl: string;
//     name: string;
//     slug: string;
// };

// export type CategoryWithProducts = {
//     created_at: string;
//     id: number;
//     imageUrl: string;
//     name: string;
//     products: ProductWithCategory[];
//     slug: string;
// };

// export type ProductWithCategory = {
//     category: Category;
//     created_at: string;
//     heroImage: string;
//     id: number;
//     imagesUrl: string[];
//     maxQuantity: number;
//     price: number | null;
//     slug: string;
//     title: string;
// };
// export type CategoriesWithProductsResponse = CategoryWithProducts[];