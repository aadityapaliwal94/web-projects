import { useEffect, useState } from "react"
import SliderImage from "./SliderImage"
import Arrow from "./Arrow"
import Dots from "./Dots"
import { fetchCarouselImages } from "../services/productService"

export default function CarouselSection({ onBuy }) {
    const [slides, setSlides] = useState([])
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        let cancelled = false

        fetchCarouselImages()
            .then((response) => {
                if (!cancelled) {
                    setSlides(response.data || [])
                }
            })
            .catch((error) => {
                console.error("Error loading carousel:", error)
            })

        return () => {
            cancelled = true
        }
    }, [])

    useEffect(() => {
        if (slides.length === 0) return

        const timerId = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex == slides.length - 1 ? 0 : prevIndex + 1)
        }, 3000)

        return () => clearInterval(timerId)
    }, [slides])

    const onLeftCheveronClick = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex == 0 ? slides.length - 1 : prevIndex - 1)
    }

    const onRightCheveronClick = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex == slides.length - 1 ? 0 : prevIndex + 1)
    }

    const currentSlide = slides[currentIndex]

    return (
        <div className="relative h-64 md:h-96 lg:h-108 mb-8 md:mb-16 lg:mb-30 shadow-2xl overflow-hidden">
            <SliderImage caresoul_images={slides} currentIndex={currentIndex} />
            <Arrow onLeftCheveronClick={onLeftCheveronClick} onRightCheveronClick={onRightCheveronClick} currentIndex={currentIndex} />
            <button
                onClick={() => currentSlide && onBuy(currentSlide)}
                className="btn-secondary absolute bottom-10 md:bottom-5 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-5 px-6 md:px-10 w-auto md:w-50 h-10 md:h-12 rounded-full md:rounded-ee-full text-base md:text-xl"
            >
                Buy Now
            </button>
            <Dots caresoul_images={slides} currentIndex={currentIndex} goToSlide={setCurrentIndex} />
        </div>
    )
}
