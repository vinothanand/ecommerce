import { combineReducers, configureStore } from "@reduxjs/toolkit";
import productsReducer from "./slice/productsSlice";
import productReducer from "./slice/productSlice";
import authReducer from "./slice/authSlice";

const reducer = combineReducers({
    productsState:productsReducer,
    productState:productReducer,
    authState:authReducer
});

const Store = configureStore({
    reducer, 
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
}); 

export default Store;