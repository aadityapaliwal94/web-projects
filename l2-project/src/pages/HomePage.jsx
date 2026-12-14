import Navbar from "../components/navbar"
import CarouselSection from "../components/CarouselSection"
import LatestProductsSection from "../components/LatestProductsSection"
import SponsorsSection from "../components/SponsorsSection"
import Footer from "../components/Footer"
import BuyProductPopup from "../components/BuyProductPopup"
import SuccessPopup from "../components/SuccessPopup"
import { ToastContainer } from "react-toastify"
import { usePurchase } from "../contexts/PurchaseContext"

const HomePage = () => {
    const {
        buyingItem,
        showBuyPopup,
        showSuccess,
        handleBuyButtonTap,
        closeBuyPopup,
        handlePurchaseSubmit,
        closeSuccessPopup,
    } = usePurchase()

    return (
        <div id="home" className="h-auto bg-theme-background min-h-screen">
            <Navbar/>
            <div>
                <CarouselSection onBuy={handleBuyButtonTap} />
                <div className="pb-6 md:pb-10">
                    <LatestProductsSection onBuy={handleBuyButtonTap} />
                    <SponsorsSection onBuy={handleBuyButtonTap} />
                    <Footer />
                    <BuyProductPopup item={buyingItem} show={showBuyPopup} onCloseTap={closeBuyPopup} onFormSubmit={handlePurchaseSubmit} />

                    {showSuccess && (
                        <SuccessPopup isOpen={true} message={"Thank you for the purchase."} onComplete={closeSuccessPopup} />
                    )}
                    <ToastContainer />
                </div>
            </div>
        </div>
    )
}

export default HomePage
