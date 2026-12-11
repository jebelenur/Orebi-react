import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import HomeIndex from "./pages/home/HomeIndex";
import ShopIndex from "./pages/shop/ShopIndex";
import ContactIndex from "./pages/contact/ContactIndex";
import RootLayout from "./components/layouts/RootLayout";
import CustomError from "./components/common/CustomError";
import LoginIndex from "./pages/login/LoginIndex";
import MyAccountIndex from "./pages/myaccount/MyAccountIndex";
import MyAccountLayout from "./components/layouts/MyAccountLayout";
import DashboardIndex from "./pages/dashboard/DashboardIndex";
import CartIndex from "./pages/cart/CartIndex";
import SignUpIndex from "./pages/signup/SignUpIndex";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route index element={<HomeIndex />} />
      <Route path="/shop" element={<ShopIndex />} />
      <Route path="/contact" element={<ContactIndex />} />
      <Route path="/cart" element={<CartIndex />} />
      <Route path="/login" element={<LoginIndex />} />
      <Route path="/signup" element={<SignUpIndex />} />
      <Route element={<MyAccountLayout />}>
        <Route path="/dashboard" element={<DashboardIndex/>} />
        <Route path="/others" element={"aita others"} />
        <Route path="/downloads" element={"aita downloads"} />
        <Route path="/address" element={"aita address"} />
        <Route path="/account-details" element={"aita account details"} />
      </Route>
      <Route path="*" element={<CustomError />} />
    </Route>
  ))

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
