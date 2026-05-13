import { BrowserRouter, Route, Routes } from "react-router-dom"
import WebTemplate from "./pages/WebTemplate"
import AdminTemplate from "./pages/AdminTemplate"
import Iphone from "./pages/WebTemplate/Iphone"
import Mac from "./pages/WebTemplate/Mac"
import Ipad from "./pages/WebTemplate/Ipad"
import Home from "./pages/WebTemplate/Home"
import Dashboard from "./pages/AdminTemplate/Dashboard"
import Category from "./pages/AdminTemplate/Category"
import NotFound from "./pages/PageNotFound"
import renderRoutes from "./pages/Routes"


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* <Route path="" element={<WebTemplate />}>
            <Route path="/iphone" element={<Iphone />} />
            <Route path="/mac" element={<Mac />} />
            <Route path="/ipad" element={<Ipad />} />
            <Route path="" element={<Home />} />
          </Route>



          <Route path="/admin" element={<AdminTemplate />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="category" element={<Category />} />
          </Route>

          <Route path="*" element={<NotFound/>}/> */}
          {renderRoutes()}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
