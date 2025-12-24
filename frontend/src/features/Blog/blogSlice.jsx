import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { blogService } from "./blogService";

export const getblog = createAsyncThunk("blog", async () => {
  try {
    return await blogService.getBlog();
  } catch (error) {
    throw new error();
  }
});

const initialState = {
  isLoading: true,
  isSuccess: false,
  isError: false,
  ismessage: "",
};

export const BlogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getblog.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getblog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.ismessage = action.payload?.message;
        state.allBlog = action.payload;
      })
      .addCase(getblog.rejected, (state, action) => {
        state.isError = true;
      });
  },
});

export const { resetState } = BlogSlice.actions;
export default BlogSlice.reducer;
