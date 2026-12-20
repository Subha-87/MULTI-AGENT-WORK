import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({                   // const [user,setUser]= useState(initialState/value)
    name:"user", // reducer name//
    initialState:{
        userData:null      // primary null state need to update //
    //  userInfo:null
    },
    reducers:{
        setUserData:(state,action) => {
            state.userData = action.payload    // state updated by adding data
        }
    }
})

export const {setUserData} = userSlice.actions  //export reducer
export default userSlice.reducer          // export slice
