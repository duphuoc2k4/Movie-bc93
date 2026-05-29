import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeTemplate from "./pages/HomeTemplate";
import AdminTemplate from "./pages/AdminTemplate";
import Home from './pages/HomeTemplate/Home'
import ListMovie from './pages/HomeTemplate/LisMovie'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<HomeTemplate />}>
          <Route path="" element={<Home/>}/>
          <Route path="/listmovie" element={<ListMovie/>}/>

        </Route>
        <Route path="/admin" element={<AdminTemplate />}></Route>
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
