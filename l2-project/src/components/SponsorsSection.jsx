import { useEffect, useState } from "react"
import SponsersCard from "./SponsersCard"
import SectionTitle from "./SectionTitle"
import { fetchSponsors } from "../services/productService"

export default function SponsorsSection({ onBuy }) {
    const [sponsors, setSponsors] = useState([])

    useEffect(() => {
        let cancelled = false

        fetchSponsors()
            .then((response) => {
                if (!cancelled) {
                    setSponsors(response.data || [])
                }
            })
            .catch((error) => {
                console.error("Error loading sponsors:", error)
            })

        return () => {
            cancelled = true
        }
    }, [])

    return (
        <section id="about">
            <SectionTitle title="Help is here." subTitle="Whenever and however you need it." />
            <div className="px-4 md:px-8 lg:px-30 pb-8 md:pb-12 lg:pb-18 flex gap-4 md:gap-5 overflow-x-scroll flex-nowrap no-scrollbar">
                {sponsors.map((item, index) => (
                    <SponsersCard key={item.title} product={item} index={index} onBuySponser={onBuy} />
                ))}
            </div>
        </section>
    )
}
