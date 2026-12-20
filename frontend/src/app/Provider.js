"use client"
import { Provider } from "react-redux"
import { store } from "@/redux/store"


export default function Providers({children}){
return(
    <Provider store={store}> 
       {children}
    </Provider>
)
}

// provided store so that app content access data from it