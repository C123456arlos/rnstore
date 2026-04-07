export const dynamic = 'force-dynamic'
import { getOrdersWithProducts } from "@/actions/orders"
import PageComponent from "@/app/admin/orders/page-component"

const Orders = async () => {
    const ordersWithProducts = await getOrdersWithProducts()
    if (!ordersWithProducts) return <div className="text-center font-bold text-2xl">no orders</div>

    return <div><PageComponent ordersWithProducts={ordersWithProducts}></PageComponent></div>
}
export default Orders