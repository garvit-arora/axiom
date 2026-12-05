"use client";

import "@fontsource/grandstander/900.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, Sprout } from "lucide-react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onAuthStateChanged } from "@firebase/auth";

import { getFirebaseAuth } from "@/lib/firebase";

const chapters = [
  {
    title: "Repository intelligence",
    image: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/cd2d844f-ae3f-4fa9-8067-b077530b6e71.webp",
  },
  {
    title: "Contract compilation",
    image: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/48f5b97e-c27c-4afd-9427-eb35aebd1751.webp",
  },
  {
    title: "Independent verification",
    image: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/cde5384e-ce4d-423f-925a-451b779066e0.webp",
  },
];

export function LandingHero() {
  const root = useRef<HTMLDivElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const focus = useRef<HTMLDivElement>(null);
  const smoother = useRef<ScrollSmoother | null>(null);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => onAuthStateChanged(getFirebaseAuth(), (user) => setAuthenticated(Boolean(user))), []);

  useEffect(() => {
    if (!root.current || !wrapper.current || !content.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    const context = gsap.context(() => {
      smoother.current?.kill();
      smoother.current = ScrollSmoother.create({
        wrapper: wrapper.current!,
        content: content.current!,
        smooth: 2,
        effects: true,
      });

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from("[data-nav]", { y: -28, opacity: 0, duration: 0.65, stagger: 0.08 })
        .from("[data-kicker]", { opacity: 0, filter: "blur(14px)", duration: 0.55 }, "-=.25")
        .from("[data-title-line]", { y: 85, opacity: 0, filter: "blur(18px)", duration: 0.9, stagger: 0.16, ease: "back.out(1.35)" }, "-=.15")
        .from("[data-subline]", { y: 28, opacity: 0, duration: 0.5 }, "-=.35")
        .from("[data-hero-action]", { y: 24, opacity: 0, duration: 0.45, stagger: 0.1 }, "-=.2")
        .from("[data-chapter-heading]", { y: 22, opacity: 0, duration: 0.45, stagger: 0.08 }, "-=.1")
        .from("[data-chapter-card]", { y: 45, opacity: 0, duration: 0.55, stagger: 0.12 }, "-=.25");

      if (focus.current) {
        ScrollTrigger.create({ trigger: focus.current, pin: true, start: "center center", end: "+=300" });
      }
    }, root);

    return () => {
      smoother.current?.kill();
      smoother.current = null;
      context.revert();
    };
  }, []);

  const scrollToChapters = () => smoother.current?.scrollTo("#chapters", true, "center center");

  return (
    <div ref={root} className="landing-root">
      <div ref={wrapper} className="smooth-wrapper">
        <div ref={content} className="smooth-content">
          <main className="meadow-frame">
            <div className="scene" aria-hidden="true">
              <img className="scene-plate" src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3ca5d10d-ea2f-4907-876f-33bde169469e.jpg" alt="" />
              <video className="scene-motion" autoPlay muted loop playsInline poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3ca5d10d-ea2f-4907-876f-33bde169469e.jpg">
                <source src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/d2cb5bef-f92b-4e91-ae93-8dc6555e56ac.mp4" type="video/mp4" />
              </video>
            </div>

            <header className="meadow-nav">
              <Link data-nav className="meadow-logo" href="/" aria-label="Axiom home"><Sprout aria-hidden="true" />Axiom</Link>
              <nav data-nav className="nav-pill" aria-label="Primary navigation">
                <a href="#architecture">Engine</a><a href="#chapters">Pipeline</a><a href="#chapters">Benchmarks</a><a href="#research">Research</a>
              </nav>
              <Link data-nav className="white-pill top-join" href={authenticated ? "/dashboard/overview" : "/login"}>{authenticated ? "Dashboard" : "Sign in"}</Link>
            </header>

            <section className="hero-copy" id="architecture">
              <p data-kicker className="hero-kicker">CONTRACT-DRIVEN</p>
              <h1 className="hero-title"><span data-title-line>SEMANTIC</span><span data-title-line>BENCHMARKS</span></h1>
              <p data-subline className="hero-subline">Compile behaviour into executable evidence.<br />Challenge implementations with mutations and counterexamples.<br />Ship reproducible tasks—not unverifiable claims.</p>
              <div className="hero-actions">
                <Link data-hero-action className="white-pill primary-action" href={authenticated ? "/dashboard/overview" : "/login"}><span>Get started</span><ArrowRight /></Link>
                <button data-hero-action className="mint-pill" type="button" onClick={scrollToChapters}><span className="play-chip"><Play fill="currentColor" /></span><span>Explore pipeline</span></button>
              </div>
            </section>

            <section ref={focus} className="chapters" id="chapters">
              <div className="chapter-heading"><h2 data-chapter-heading>PIPELINE</h2><Link data-chapter-heading href="/dashboard/overview">open research workspace <ArrowRight /></Link></div>
              <div className="chapter-row">
                {chapters.map((chapter) => <Link data-chapter-card className="chapter-card" href="/dashboard/overview" key={chapter.title} aria-label={chapter.title}><img src={chapter.image} alt="" /><span className="card-shade" /><span className="card-play"><Play fill="currentColor" /></span><strong>{chapter.title}</strong></Link>)}
              </div>
            </section>
          </main>
          <section className="after-hero" id="research"><p>AXIOM / RESEARCH INFRASTRUCTURE</p><h2>Every result must be measured.</h2></section>
        </div>
      </div>
    </div>
  );
}
