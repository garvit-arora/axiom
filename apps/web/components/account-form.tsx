"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Box, LockKeyhole, Mail, UserRound } from "lucide-react";
import { createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, updateProfile } from "@firebase/auth";

import { getFirebaseAuth } from "@/lib/firebase";

export function AccountForm({ mode }: { mode: "register" | "reset" }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setMessage("");
    try {
      const auth = getFirebaseAuth();
      const email = String(form.get("email"));
      if (mode === "reset") {
        await sendPasswordResetEmail(auth, email);
        setMessage("Password reset instructions were sent. Check your inbox.");
      } else {
        const credential = await createUserWithEmailAndPassword(auth, email, String(form.get("password")));
        await updateProfile(credential.user, { displayName: String(form.get("name")) });
        await sendEmailVerification(credential.user);
        setMessage("Account created. Verify your email, then sign in.");
      }
    } catch (error) {
      const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
      if (code.includes("email-already-in-use")) setMessage("An account already uses this email. Try logging in.");
      else if (code.includes("weak-password")) setMessage("Use a stronger password with at least six characters.");
      else setMessage(error instanceof Error ? error.message : "The request could not be completed.");
    } finally {
      setLoading(false);
    }
  };

  const register = mode === "register";
  return <main className="account-page"><div className="account-orb orb-one"/><div className="account-orb orb-two"/><section className="account-card"><Link className="account-back" href="/login"><ArrowLeft/>Back to login</Link><div className="account-mark"><Box/></div><span className="account-kicker">AXIOM WORKSPACE</span><h1>{register ? "Create your account" : "Recover your account"}</h1><p>{register ? "Start building reproducible, contract-driven software benchmarks." : "We’ll send a secure Firebase password-reset link to your email."}</p><form onSubmit={submit}>{register && <label><span>Full name</span><div><UserRound/><input required name="name" autoComplete="name" placeholder="Your name"/></div></label>}<label><span>Email address</span><div><Mail/><input required name="email" type="email" autoComplete="email" placeholder="you@example.com"/></div></label>{register && <label><span>Password</span><div><LockKeyhole/><input required name="password" type="password" minLength={6} autoComplete="new-password" placeholder="At least 6 characters"/></div></label>}<button disabled={loading}>{loading ? "Please wait…" : register ? "Create account" : "Send reset link"}<ArrowRight/></button>{message && <output>{message}</output>}</form><small>{register ? <>Already registered? <Link href="/login">Log in</Link></> : <>Remembered it? <Link href="/login">Return to login</Link></>}</small></section></main>;
}
