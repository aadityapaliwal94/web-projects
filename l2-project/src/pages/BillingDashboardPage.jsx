import { useState, useEffect } from "react"
import { ToastContainer } from "react-toastify"
import PaginationView from "../components/PaginationView"
import MostBoughtCard from "../components/MostBoughtCard"
import InvoiceList from "../components/InvoiceList"
import { PAGE_SIZE } from "../utils/constants"
import { fetchInvoices, fetchTopProducts } from "../services/purchaseService"

const BillingDashboardPage = () => {
    const col_data = [
        { key: "id", label: "Invoice ID" },
        { key: "product", label: "Product" },
        { key: "email", label: "User Email" },
        { key: "date", label: "Date" },
        { key: "status", label: "Status" },
    ]

    const [pageNumber, setPageNumber] = useState(0)
    const [invoiceList, setInvoiceList] = useState([])
    const [topProducts, setTopProducts] = useState([])
    const [isPrevButtonEnabled, setIsPrevButtonEnabled] = useState(false)
    const [isNextButtonEnabled, setIsNextButtonEnabled] = useState(true)

    useEffect(() => {
        let cancelled = false

        fetchInvoices(pageNumber, PAGE_SIZE)
            .then((response) => {
                if (cancelled) return
                const list = response.data || []
                setInvoiceList(list)
                setIsNextButtonEnabled(list.length >= PAGE_SIZE)
            })
            .catch((error) => {
                console.error("Error loading invoices:", error)
                if (!cancelled) {
                    setInvoiceList([])
                    setIsNextButtonEnabled(false)
                }
            })

        return () => {
            cancelled = true
        }
    }, [pageNumber])

    useEffect(() => {
        let cancelled = false

        fetchTopProducts()
            .then((response) => {
                if (!cancelled) {
                    setTopProducts(response.data || [])
                }
            })
            .catch((error) => {
                console.error("Error loading top products:", error)
            })

        return () => {
            cancelled = true
        }
    }, [])

    const _onPrevButtonTap = () => {
        if (pageNumber > 0) {
            setPageNumber(prev => prev - 1)
            if (pageNumber - 1 === 0) {
                setIsPrevButtonEnabled(false)
            }
        }
    }

    const _onNextButtonTap = () => {
        setIsPrevButtonEnabled(true)
        setPageNumber(prev => prev + 1)
    }

    return (
        <div className="h-screen px-10 flex flex-col">
            <h1 className="text-4xl font-bold pt-5 text-theme-primary">Billing</h1>
            {topProducts.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {topProducts.map((item, index) => (
                        <MostBoughtCard key={item.product} item={item} index={index} />
                    ))}
                </div>
            )}
            <div className="flex-1 overflow-auto mt-10">
                <InvoiceList list={invoiceList} col_data={col_data} />
            </div>
            {(invoiceList.length != 0 || pageNumber != 0) &&
                <PaginationView pageNumber={pageNumber} _onPrevButtonTap={_onPrevButtonTap} _onNextButtonTap={_onNextButtonTap} isPrevButtonEnabled={isPrevButtonEnabled} isNextButtonEnabled={isNextButtonEnabled} />
            }
            <ToastContainer />
        </div>
    )
}

export default BillingDashboardPage
