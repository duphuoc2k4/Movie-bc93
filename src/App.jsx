import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeTemplate from "./pages/HomeTemplate";
import AdminTemplate from "./pages/AdminTemplate";
import Home from './pages/HomeTemplate/Home'
import ListMovie from './pages/HomeTemplate/LisMovie'
import AddUser from "./pages/AdminTemplate/AddUser";
import Dashboard from "./pages/AdminTemplate/Dashboard";
import  "@/index.css"
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<HomeTemplate />}>
          <Route path="" element={<Home/>}/>
          <Route path="list-movie" element={<ListMovie/>}/>

        </Route>
        <Route path="/admin" element={<AdminTemplate />}>
        <Route path=""  element={<Dashboard/>}/>
        <Route path="add-user" element={<AddUser/>}/>

        </Route>
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
