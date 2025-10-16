import { BrowserRouter, Route, Routes } from "react-router";
import ShortenUrlPage from "./Components/ShortenUrlPage";
import { Toaster } from "react-hot-toast";
import LandingPage from "./Components/LandingPage";
import AboutPage from "./Components/AboutPage";
import RegisterPage from "./Components/RegisterPage";
import Login from "./Components/Login";
import DashboardLayout from "./DashBoard/DashboardLayout";
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import PrivateRoute from "./PrivateRoute";
import ErrorPage from "./Components/ErrorPage";

const AppRouter=()=>{

    const hideHeaderFooter = location.pathname.startsWith("/s");
    return(
        <>
    {!hideHeaderFooter && <Navbar/>}
      <Toaster position='bottom-center'/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/about' element={<AboutPage/>}/>
        <Route path="/s/:url" element={<ShortenUrlPage/>}/>
        <Route path="/register" element={<PrivateRoute publicPage={true}> <RegisterPage/>  </PrivateRoute>}/>
        <Route path='/login' element={ <PrivateRoute publicPage={true}> <Login/>  </PrivateRoute>} />
        <Route path='/dashboard' element={ <PrivateRoute publicPage={false}> <DashboardLayout/> </PrivateRoute>}/>
        <Route path="/error" element={ <ErrorPage />} />
        <Route path="*" element={ <ErrorPage message="We can't seem to find the page you're looking for"/>} />
      </Routes>
      {!hideHeaderFooter && <Footer/>}
      </>
    );
}

export default AppRouter;

export const SubDomainRouter =() =>{
    return(
        <Routes>
            <Route path="/:url" element={<ShortenUrlPage/>}/>
        </Routes>
    );
}