import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, register, clearError } from "../../../store/authSlice";
import client, { getStoredToken } from "../../../api/client";
import { mergeGuestCartIntoServerCart } from "../../../lib/guestCart";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useSelector((s) => s.auth);

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    dispatch(clearError());
  }, [mode, dispatch]);

  useEffect(() => {
    if (getStoredToken()) {
      navigate(from, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only redirect if already signed in on entry
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const action =
      mode === "login"
        ? await dispatch(login({ email, password }))
        : await dispatch(register({ email, password, fullName, phoneNumber }));

    if (login.fulfilled.match(action) || register.fulfilled.match(action)) {
      try {
        await mergeGuestCartIntoServerCart(client);
      } catch (err) {
        console.error(err);
      }
      navigate(from, { replace: true });
    }
  }

  return (
    <div className="min-h-screen bg-[#101010] pt-24 pb-16 px-4">
      <div className="max-w-md mx-auto rounded-2xl border border-white/10 bg-[#1a1a1a] p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-white mb-2 text-center">
          {mode === "login" ? "Sign in" : "Create account"}
        </h1>
        <p className="text-white/50 text-sm text-center mb-8">
          Sign in to checkout. You can browse the store and fill your bag as a guest first.
        </p>

        <div className="flex rounded-lg bg-black/40 p-1 mb-6">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`flex-1 rounded-md py-2 text-sm font-medium transition ${
              mode === "login" ? "bg-yellow-400 text-black" : "text-white/60"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`flex-1 rounded-md py-2 text-sm font-medium transition ${
              mode === "register" ? "bg-yellow-400 text-black" : "text-white/60"
            }`}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-500/15 border border-red-500/40 px-3 py-2 text-sm text-red-300">
            {error}
            <button
              type="button"
              className="ml-2 underline text-white/80"
              onClick={() => dispatch(clearError())}
            >
              Dismiss
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label className="block text-xs text-white/50 mb-1">Full name</label>
                <input
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-white outline-none focus:border-yellow-400/60"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Optional"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1">Phone</label>
                <input
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-white outline-none focus:border-yellow-400/60"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Optional"
                />
              </div>
            </>
          )}
          <div>
            <label className="block text-xs text-white/50 mb-1">Email</label>
            <input
              required
              type="email"
              className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-white outline-none focus:border-yellow-400/60"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1">Password</label>
            <input
              required
              type="password"
              minLength={6}
              className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-white outline-none focus:border-yellow-400/60"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-yellow-400 py-3 font-bold text-black hover:bg-yellow-300 disabled:opacity-50 transition"
          >
            {loading ? "Please wait…" : mode === "login" ? "Sign in" : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/40">
          Demo: <span className="text-white/70">customer@mitzone.com</span> /{" "}
          <span className="text-white/70">customer123</span>
        </p>

        <div className="mt-6 text-center">
          <Link to="/" className="text-yellow-400/90 text-sm no-underline hover:underline">
            ← Back to store
          </Link>
        </div>
      </div>
    </div>
  );
}
