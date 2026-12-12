import type { Metadata } from "next";
import LoginClient from "./LoginClient";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your Velvet Bean account or join the Roasters Club for early access to small-batch roasts and saved brewing preferences.",
};

export default function LoginPage() {
  return <LoginClient />;
}
