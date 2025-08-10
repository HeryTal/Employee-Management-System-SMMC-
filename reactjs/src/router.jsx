import { createBrowserRouter } from "react-router-dom";
import Entry from "./view/entry";
import DefaultLayout from "./component/DefaultLayout";
import GuestLayout from "./component/GuestLayout";
import
    import Sidebar from "./component/sidebar";
const router = createBrowserRouter([

    {
        path:'/DefaultLayout',
        element: <DefaultLayout/>,
        children: [
            {
                path:'/entry',
                element: <Entry/>
        
            }
            {
                path:'/sidebar',
                element: <Sidebar/>
        
            }
        ]

    },
    {
        path:'/GuestLayout',
        element: <GuestLayout/>,
        children: [
            {
                path:'/Login',
                element: <Login/>
        
            },
            {
                path:'/Signup',
                element: <Signup/>
            }, 
        ]
    }
])
export default router;