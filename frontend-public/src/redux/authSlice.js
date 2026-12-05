import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginUser } from "../api/authAPI.js";

export const login = createAsyncThunk(
  "auth/login",
  async (form, { rejectWithValue }) => {
    try {
      return await loginUser(form);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Server is not responding",
      );
    }
  },
);

const initialState = {
  token: localStorage.getItem("token"),
  username: localStorage.getItem("username"),
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.username = null;
      state.status = "idle";
      localStorage.removeItem("token");
      localStorage.removeItem("username");
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        const { token, username } = action.payload;
        state.status = "succeeded";
        state.token = token;
        state.username = username;
        localStorage.setItem("token", token);
        localStorage.setItem("username", username);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;

export const selectIsAuth = (state) => Boolean(state.auth.token);
export const selectUsername = (state) => state.auth.username;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;
