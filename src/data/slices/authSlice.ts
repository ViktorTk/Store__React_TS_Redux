import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  loginAPI,
  logoutAPI,
  type IUser,
  type IUserData,
} from "../api/AuthAPI";
import { getToken } from "../../utils/tokenHelper";

interface IAuthState {
  user: IUser | null;
  token: string | null;
  isAuthenticated: boolean;
  status: "idle" | "loading" | "success" | "error";
  error: string | null;
}

const initialState: IAuthState = {
  user: null,
  token: getToken(),
  isAuthenticated: !!getToken(),
  status: "idle",
  error: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async (userData: IUserData, { rejectWithValue }) => {
    try {
      return await loginAPI(userData);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

// // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // // //

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      logoutAPI();
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.status = "idle";
      state.error = null;
    },
    clearError: (state) => {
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
        state.status = "success";
        state.user = action.payload.user;
        state.token = action.payload.accessToken;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload as string;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
