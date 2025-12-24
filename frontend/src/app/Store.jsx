import { combineReducers, configureStore } from "@reduxjs/toolkit";
import BlogReducer from "../features/Blog/blogSlice";

const rootReducer = combineReducers({
  blog: BlogReducer,
});

export const store = configureStore({
  reducer: rootReducer,

  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});
