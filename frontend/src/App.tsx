import {BrowserRouter,Routes,Route} from "react-router-dom";
import './App.css'
import MainPage from "./pages/MainPage.tsx";
import GetPage from "./pages/GetPage.tsx";
import ProductPage from "./pages/ProductPage.tsx";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path={"/"} element={<MainPage/>}/>
        <Route path={"/get"} element={<GetPage/>}/>
        <Route path={"/product/:id"} element={<ProductPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
