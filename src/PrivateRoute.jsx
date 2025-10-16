import { Navigate } from "react-router";
import { useStoreContext } from "./contextApi/ContextApi";

export default function PrivateRoute({children, publicPage}){

    const {token} =useStoreContext();

    if(publicPage){
        return token ? <Navigate to="/dashboard" /> : children;
    }
    return !token? <Navigate to="/login" /> : children;
}