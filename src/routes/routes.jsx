import {  createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import Singup from "../pages/Singup";
import Home from "../pages/Home"
import App from "../App";

const route = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [

            {
                path:"/login",
                element:<Login/>
            },
            {
                path:"/singup",
                element:<Singup/>
            },
            
        ]
    }
])
export default route