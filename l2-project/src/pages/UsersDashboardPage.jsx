import { useEffect, useState } from "react"
import { ToastContainer } from "react-toastify"
import TableView from "../components/TableView"
import PaginationView from "../components/PaginationView"
import { PAGE_SIZE } from "../utils/constants"
import { fetchBuyers } from "../services/purchaseService"

const UsersDashboardPage = () => {
    const col_data = [
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "items", label: "Items Purchased" }
    ]

    const [pageNumber, setPageNumber] = useState(0)
    const [usersList, setUsersList] = useState([])
    const [isPrevButtonEnabled, setIsPrevButtonEnabled] = useState(false)
    const [isNextButtonEnabled, setIsNextButtonEnabled] = useState(true)

    useEffect(() => {
        let cancelled = false

        fetchBuyers(pageNumber, PAGE_SIZE)
            .then((response) => {
                if (cancelled) return
                const list = response.data || []
                setUsersList(list)
                setIsNextButtonEnabled(list.length >= PAGE_SIZE)
            })
            .catch((error) => {
                console.error("Error loading buyers:", error)
                if (!cancelled) {
                    setUsersList([])
                    setIsNextButtonEnabled(false)
                }
            })

        return () => {
            cancelled = true
        }
    }, [pageNumber])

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
            <h1 className="text-4xl font-bold pt-5 text-theme-primary">
                Manage
            </h1>
            <div className="flex-1 overflow-auto">
                <TableView colData={col_data} listData={usersList} />
            </div>
            {(usersList.length != 0 || pageNumber != 0) &&
                <PaginationView pageNumber={pageNumber} _onPrevButtonTap={_onPrevButtonTap} _onNextButtonTap={_onNextButtonTap} isPrevButtonEnabled={isPrevButtonEnabled} isNextButtonEnabled={isNextButtonEnabled} />
            }

            <ToastContainer />
        </div>
    )
}

export default UsersDashboardPage
