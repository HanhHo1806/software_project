import {configureStore} from "@reduxjs/toolkit"
import productsReducer from "./productsSlice"

const appReducer = (state = {}) => state

const store = configureStore({
    reducer:{
        app: appReducer,
        products: productsReducer,
    }
})
export default store