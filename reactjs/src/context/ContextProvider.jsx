import { Children, createContext, useState } from "react";
const StateContext = createContext (
    {
        currentUser: null,
        token:null,
        setUser:() => {},
        setToken:()=> {},
    }
)

export const ContextProvider = ({Children}) => {
    const [user,setUser] = useState({})
    const [token, _setToken] = useState(localStorage.getItem('ACCES_TOKEN'))

    const setToken =(token) => {
        _seToken (token)
        if (token) {
            localStorage.setItem('ACCES_TOKEN', token);
        } else {
            localStorage.removeItem('ACCES_TOKEN')
        }
    }

    return(
        <StateContext.Provider>

        </StateContext.Provider>
    )
}