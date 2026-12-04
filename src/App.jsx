import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import HomeIndex from "./pages/home/HomeIndex";
import ShopIndex from "./pages/shop/ShopIndex";
import ContactIndex from "./pages/contact/ContactIndex";
import RootLayout from "./components/layouts/RootLayout";
import CustomError from "./components/common/CustomError";
import LoginIndex from "./pages/login/LoginIndex";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout/>}>
      <Route index element={<HomeIndex/>}/>
      <Route path="/shop" element={<ShopIndex/>}/>
      <Route path="/contact" element={<ContactIndex/>}/>
      <Route path="/login" element={<LoginIndex/>}/>
      <Route path="*" element={<CustomError/>}/>
    </Route>
  ))

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
