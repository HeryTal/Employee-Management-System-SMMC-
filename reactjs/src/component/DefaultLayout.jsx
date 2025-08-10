import { Navigate } from "react-router-dom";
import {useStateContext} from "../context/ContextProvider.jsx";


export default function DefaultLayout () {
    const {user,Token} = useStateContext()
    
    
    if (!Token) {
        return <Navigate to="/Login"/>
    }

    return (
        <div>
            <Outlet/>
        </div>
    )
}
