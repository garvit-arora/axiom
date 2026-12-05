"use client";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Leaf, LockKeyhole, Mail } from "lucide-react";
import gsap from "gsap";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  GoogleAuthProvider,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "@firebase/auth";

import { getFirebaseAuth } from "@/lib/firebase";

const tiles = ["t20", "t31", "t02", "t22", "t13", "t33"];

export function LoginHero() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.timeline({ defaults: { duration: .55, ease: "power3.out" } })
        .from("[data-quote]", { clipPath: "inset(0 0 100% 0)", opacity: 0, duration: .75 })
        .from("[data-quote-footer]", { y: 20, opacity: 0 }, "-=.35")
        .from("[data-auth-brand]", { y: 18, opacity: 0 }, "-=.25")
        .from("[data-auth-title]", { clipPath: "inset(0 0 100% 0)", opacity: 0 }, "-=.2")
        .from("[data-auth-subtitle]", { y: 15, opacity: 0 }, "-=.3")
        .from("[data-auth-field]", { y: 22, opacity: 0, stagger: .1 }, "-=.2")
        .from("[data-auth-action]", { y: 18, opacity: 0, stagger: .08 }, "-=.2");
    }, root);
    return () => context.revert();
  }, []);

  const revealVideo = () => {
    if (video.current) video.current.classList.add("is-ready");
  };

  const describeError = (error: unknown) => {
    const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
    if (code.includes("invalid-credential")) return "The email or password is incorrect.";
    if (code.includes("too-many-requests")) return "Too many attempts. Please wait before trying again.";
    if (code.includes("popup-closed")) return "Google sign-in was closed before completion.";
    if (code.includes("popup-blocked")) return "The sign-in popup was blocked by your browser.";
    return error instanceof Error ? error.message : "Authentication failed. Please try again.";
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setMessage("");
    try {
      const auth = getFirebaseAuth();
      await setPersistence(auth, form.get("remember") ? browserLocalPersistence : browserSessionPersistence);
      await signInWithEmailAndPassword(auth, String(form.get("email")), String(form.get("password")));
      router.push("/dashboard/overview");
    } catch (error) {
      setMessage(describeError(error));
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    setMessage("");
    try {
      const auth = getFirebaseAuth();
      await signInWithPopup(auth, new GoogleAuthProvider());
      router.push("/dashboard/overview");
    } catch (error) {
      setMessage(describeError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main ref={root} className="auth-shell">
      <section className="auth-photo" aria-label="A sunlit greenhouse">
        <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/61db05ee-e08b-47b7-8ab6-541c5c510237.jpg" alt="A designer tending plants in a sunlit greenhouse" />
        <video ref={video} autoPlay muted loop playsInline onCanPlay={revealVideo} aria-hidden="true">
          <source src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/221f7a06-5ecc-40b6-9ece-26f1f982db64.mp4" type="video/mp4" />
        </video>
        <div className="tile-pattern" aria-hidden="true"><i className="cutout" />{tiles.map((tile) => <i className={tile} key={tile} />)}</div>
        <div className="photo-glass">
          <blockquote data-quote>“Axiom turns an ambitious benchmark idea into engineering evidence I can inspect, reproduce, and trust.”</blockquote>
          <div data-quote-footer className="quote-footer"><div><strong>Verification, not vibes</strong><span>Contract-driven benchmark infrastructure</span></div><div className="quote-arrows"><button type="button" aria-label="Previous quote"><ArrowLeft /></button><button type="button" aria-label="Next quote"><ArrowRight /></button></div></div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrap">
          <Link data-auth-brand className="auth-brand" href="/"><span><Leaf /><Leaf /></span>Axiom</Link>
          <div data-auth-title className="auth-title"><h1>Welcome back</h1></div>
          <p data-auth-subtitle className="auth-subtitle">Sign in to continue your benchmark research.</p>

          <form className="login-form" onSubmit={submit}>
            <label data-auth-field><span>Email address</span><div className="auth-input"><Mail /><input required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></div></label>
            <label data-auth-field><span>Password</span><div className="auth-input"><LockKeyhole /><input required type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" placeholder="Enter your password" /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff /> : <Eye />}</button></div></label>
            <div data-auth-field className="form-options"><label className="remember"><input type="checkbox" name="remember" /> <span>Remember me</span></label><Link href="/forgot-password">Forgot password?</Link></div>
            <button data-auth-action className="auth-submit" type="submit" disabled={loading}>{loading ? "Signing in…" : "Log in"} {!loading && <ArrowRight />}</button>
            <div data-auth-action className="auth-divider"><span>or</span></div>
            <button data-auth-action className="google-button" type="button" disabled={loading} onClick={signInWithGoogle}><span className="google-mark">G</span>Continue with Google</button>
            {message && <p className="auth-message" role="status">{message}</p>}
          </form>
          <p data-auth-action className="auth-switch">New to Axiom? <Link href="/register">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}
