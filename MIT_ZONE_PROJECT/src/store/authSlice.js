import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import client, { readStoredUser, setAuthSession, getStoredToken } from "../api/client";

const initialState = {
  token: getStoredToken(),
  user: readStoredUser(),
  loading: false,
  error: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await client.post("/auth/login", { email, password });
      const data = res.data?.data;
      if (!data?.accessToken) {
        return rejectWithValue("Invalid response from server");
      }
      const user = {
        userId: data.userId,
        email: data.email,
        fullName: data.fullName,
        role: data.role,
      };
      setAuthSession(data.accessToken, user);
      return { token: data.accessToken, user };
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Login failed";
      return rejectWithValue(msg);
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async ({ email, password, fullName, phoneNumber }, { rejectWithValue }) => {
    try {
      const body = { email, password };
      if (fullName) body.fullName = fullName;
      if (phoneNumber) body.phoneNumber = phoneNumber;
      const res = await client.post("/auth/register", body);
      const data = res.data?.data;
      if (!data?.accessToken) {
        return rejectWithValue("Invalid response from server");
      }
      const user = {
        userId: data.userId,
        email: data.email,
        fullName: data.fullName,
        role: data.role,
      };
      setAuthSession(data.accessToken, user);
      return { token: data.accessToken, user };
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Registration failed";
      return rejectWithValue(msg);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.error = null;
      setAuthSession(null, null);
    },
    hydrateFromStorage(state) {
      state.token = getStoredToken();
      state.user = readStoredUser();
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message || "Login failed";
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message || "Registration failed";
      });
  },
});

export const { logout, hydrateFromStorage, clearError } = authSlice.actions;
export default authSlice.reducer;
