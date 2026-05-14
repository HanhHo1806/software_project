import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import authReducer from "./authSlice";

const appReducer = (state = {}) => state;

const store = configureStore({
  reducer: {
    app: appReducer,
    products: productsReducer,
    auth: authReducer,
  },
});
export default store;