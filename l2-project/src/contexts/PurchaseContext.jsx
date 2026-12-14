import { createContext, useContext, useState, useCallback } from "react";
import { toast } from "react-toastify";
import { createPurchase } from "../services/purchaseService";

const PurchaseContext = createContext(null);

export const usePurchase = () => {
    const context = useContext(PurchaseContext);
    if (!context) {
        throw new Error("usePurchase must be used within a PurchaseProvider");
    }
    return context;
};

export const PurchaseProvider = ({ children }) => {
    const [buyingItem, setBuyingItem] = useState({});
    const [showBuyPopup, setShowBuyPopup] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleBuyButtonTap = useCallback((item) => {
        setBuyingItem(item);
        setShowBuyPopup(true);
    }, []);

    const closeBuyPopup = useCallback(() => {
        setShowBuyPopup(false);
        setBuyingItem({});
    }, []);

    const handlePurchaseSubmit = useCallback(async (name, email, itemName) => {
        try {
            await createPurchase({ name, email, product: itemName });
        } catch (error) {
            toast.error(error.message || "Could not save the purchase", {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: true,
            });
            throw error;
        }

        setShowBuyPopup(false);
        setBuyingItem({});
        setShowSuccess(true);
    }, []);

    const closeSuccessPopup = useCallback(() => {
        setShowSuccess(false);
    }, []);

    const value = {
        buyingItem,
        showBuyPopup,
        showSuccess,
        handleBuyButtonTap,
        closeBuyPopup,
        handlePurchaseSubmit,
        closeSuccessPopup,
    };

    return (
        <PurchaseContext.Provider value={value}>
            {children}
        </PurchaseContext.Provider>
    );
};
