import { useState, type FC } from "react";
import {
  useAuth,
  useSignInMutation,
  useSignUpMutation,
  useSignOutMutation,
  useSendPasswordResetMutation,
} from "@/entities/auth";

import { Button } from "@/shared/ui";
import { useNavigate } from "react-router";

export const AuthPage: FC = () => {
  const [email, setEmail] = useState("qwe@qwe.com");
  const [password, setPassword] = useState("qwe123");
  const navigate = useNavigate();

  const { user, isAuthenticated } = useAuth();
  const [signIn, { isLoading: isSigningIn }] = useSignInMutation();
  const [signUp, { isLoading: isSigningUp }] = useSignUpMutation();
  const [signOut, { isLoading: isSigningOut }] = useSignOutMutation();
  const [sendPasswordReset, { isLoading: isSendingReset }] =
    useSendPasswordResetMutation();

  const handleSignIn = async () => {
    try {
      const result = await signIn({ email, password }).unwrap();
      navigate("/");
      console.log("Sign in successful:", result.message);
    } catch (error) {
      console.error("Sign in failed:", error);
    }
  };

  const handleSignUp = async () => {
    try {
      const result = await signUp({ email, password }).unwrap();
      navigate("/");
      console.log("Sign up successful:", result.message);
    } catch (error) {
      console.error("Sign up failed:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      const result = await signOut().unwrap();
      console.log("Sign out successful:", result.message);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  const handlePasswordReset = async () => {
    try {
      const result = await sendPasswordReset(email).unwrap();
      console.log("Password reset sent:", result.message);
    } catch (error) {
      console.error("Password reset failed:", error);
    }
  };

  return (
    <div>
      <div className="flex sm:text-4xl text-2xl mb-4 w-full justify-center items-center whitespace-nowrap">
        <h2 className="mr-2.5">
          {isAuthenticated ? "Welcome Back!" : "Please sign in -"}
        </h2>
        <h1>MMO KIDS</h1>
      </div>

      {/* Current User Display */}
      <div className="mb-4 p-3 bg-gray-100 rounded">
        {!user ? (
          <h3 className="font-bold">No user signed in</h3>
        ) : user ? (
          <div>
            <p>Current User: {user ? user.email : "Loading..."}</p>
            <p>Email: {user.email}</p>
            <p>UID: {user.id}</p>
            <p>Verified: {user.confirmed_at ? "Yes" : "No"}</p>
          </div>
        ) : (
          <p>No user signed in</p>
        )}
      </div>

      {/* Auth Forms */}
      <div className="space-y-4">
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleSignIn}
            disabled={isSigningIn || !email || !password || isAuthenticated}
          >
            {isSigningIn ? "Signing In..." : "Sign In"}
          </Button>

          <Button
            onClick={handleSignUp}
            disabled={isSigningUp || !email || !password}
            className="bg-green-500"
          >
            {isSigningUp ? "Signing Up..." : "Sign Up"}
          </Button>

          <Button
            onClick={handleSignOut}
            disabled={isSigningOut || !user}
            className="bg-red-500"
          >
            {isSigningOut ? "Signing Out..." : "Sign Out"}
          </Button>
        </div>

        <Button
          onClick={handlePasswordReset}
          disabled={isSendingReset || !email}
          className="w-full bg-gray-500"
        >
          {isSendingReset ? "Sending..." : "Send Password Reset"}
        </Button>
      </div>

      {/* Debug Info */}
      <div className="mt-4 p-3 bg-yellow-50 rounded text-sm">
        <h4 className="font-bold">Debug:</h4>
        <p>State User: {user ? user.email : "null"}</p>
      </div>
    </div>
  );
};
