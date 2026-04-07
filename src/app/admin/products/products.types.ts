import { Category } from "../categories/categories.types"

export type ProductWithCategory = {
    id: Category[]
    title: string
    slug: string
    imagesUrl: string[]
    price: number
    heroImage: string
    category: number
    maxQuantity: number
    created_at: string
}

export type ProductsWithCategoriesResponse = ProductWithCategory[]
export type UpdateProductSchema = {
    category: number
    heroImage: string
    imagesUrl: string[]
    maxQuantity: number
    price: number
    slug: string
    title: string
}