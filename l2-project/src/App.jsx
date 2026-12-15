import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import DashboardPage from "./pages/DashboardPage"
import UsersDashboardPage from "./pages/UsersDashboardPage"
import BillingDashboardPage from "./pages/BillingDashboardPage"
import LoginPage from "./pages/LoginPage"
import RequireAuth from "./components/RequireAuth"
import { PurchaseProvider } from "./contexts/PurchaseContext"
import { AuthProvider } from "./contexts/AuthContext"

function App() {  

  return (
    <AuthProvider>
      <PurchaseProvider>
        <Routes>
          <Route path="/" Component={HomePage} />
          <Route path="/login" Component={LoginPage} />
          <Route element={<RequireAuth />}>
            <Route path="/dashboard" Component={DashboardPage}>
              <Route path="users" Component={UsersDashboardPage} />
              <Route path="billing" Component={BillingDashboardPage} />
            </Route>
          </Route>
        </Routes>
      </PurchaseProvider>
    </AuthProvider>
  )
}

export default App
