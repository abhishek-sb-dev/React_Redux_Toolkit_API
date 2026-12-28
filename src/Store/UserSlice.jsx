import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllProducts = createAsyncThunk('/user/getAllProducts', async()=> {
    const response = await axios.get('https://dummyjson.com/products');
    const data = await response.data;
    return data;
})

export const login = createAsyncThunk('user/login', async(userData,thunk) => {
    const response = await axios.post('https://dummyjson.com/auth/login', {username:userData.username, 
    password:userData.password}).catch(error=> error);

    const data = await response.data;
    return data;
})

const UserSlice = createSlice({
    name: 'user',
    initialState: {
        date:[],
        status: 'pending',
        error: null,
        userInformation: {},
        userLoggedIn: false,
    },
    reducers:{

    },

    extraReducers:(builder) => {
        builder.addCase(getAllProducts.pending,(state)=> {
            state.status = 'pending';
        }).addCase(getAllProducts.fulfilled,(state, action) =>{
            state.status = 'success';
            state.data = action.payload.products;
        }).addCase(getAllProducts.rejected, (state, action) => {
            state.error = action.error;
        })

        builder.addCase(login.fulfilled,(state,action)=> {
            state.userInformation = action.payload;
            if(state.userInformation.id) {
            state.userLoggedIn = true;
            }
        }).addCase(login.pending, (state)=> {
            state.userLoggedIn = false;
        }).addCase(login.rejected,(state, action)=> {
            state.userLoggedIn = false;
            state.error = action.error;
        })
    }
})

export default UserSlice.reducer;