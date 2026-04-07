// export const dynamic = 'force-dynamic';
// import { getCategoriesWithProducts } from "@/actions/categories"
// import { ProductPageComponent } from "./page-component"
// import { getProductsWithCategories } from "@/actions/products"
// export default async function Products() {
//     console.log('FETCH PRODUCTS')
//     const categories = await getCategoriesWithProducts()
//     const productsWithCategories = await getProductsWithCategories()
//     return <ProductPageComponent categories={categories} productsWithCategories={productsWithCategories}></ProductPageComponent>
// }
export const dynamic = 'force-dynamic'
import { getCategoriesWithProducts } from "@/actions/categories";
import { getProductsWithCategories } from "@/actions/products";
import { ProductPageComponent } from "./page-component";




export default async function Products() {
    const categories = await getCategoriesWithProducts();
    const productsWithCategories = await getProductsWithCategories();

    console.log('SERVER PRODUCTS:', productsWithCategories);

    return (
        <ProductPageComponent
            categories={categories}
            // @ts-ignore
            productsWithCategories={productsWithCategories}
        />
    );
}


