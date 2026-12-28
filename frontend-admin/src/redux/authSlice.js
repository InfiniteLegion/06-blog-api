import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginUser } from "../api/authAPI.js";

export const login = createAsyncThunk(
  "auth/login",
  async (form, { rejectWithValue }) => {
    try {
      return await loginUser(form);
    } catch (error) {
      console.log(error.code, error.message);
      console.log(error.config?.baseURL, error.config?.url);
      console.log(error.response?.status, error.response?.data);

      return rejectWithValue(
        error.response?.data?.message ||
          (error.response
            ? `Server error: ${error.response.status}`
            : "Server is not responding"),
      );
    }
  },
);

const initialState = {
  token: localStorage.getItem("token"),
  username: localStorage.getItem("username"),
  role: localStorage.getItem("role"),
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
      state.role = null;
      state.status = "idle";
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      localStorage.removeItem("role");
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
        const { token, username, role } = action.payload;
        state.status = "succeeded";
        state.token = token;
        state.username = username;
        state.role = role;
        localStorage.setItem("token", token);
        localStorage.setItem("username", username);
        localStorage.setItem("role", role);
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
export const selectRole = (state) => state.auth.role;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;
