import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"
import SectionTitle from "./SectionTitle"
import { fetchProducts } from "../services/productService"

export default function LatestProductsSection({ onBuy }) {
    const [products, setProducts] = useState([])

    useEffect(() => {
        let cancelled = false

        fetchProducts()
            .then((response) => {
                if (!cancelled) {
                    setProducts(response.data || [])
                }
            })
            .catch((error) => {
                console.error("Error loading products:", error)
            })

        return () => {
            cancelled = true
        }
    }, [])

    return (
        <section id="store">
            <SectionTitle title="The latest." subTitle="Take a look at what's new right now." />
            <div className="px-4 md:px-8 lg:px-30 pb-8 md:pb-12 lg:pb-18 flex gap-4 md:gap-5 overflow-x-scroll flex-nowrap no-scrollbar">
                {products.map((item, index) => (
                    <ProductCard key={item.title} product={item} index={index} onBuyProduct={onBuy} />
                ))}
            </div>
        </section>
    )
}
