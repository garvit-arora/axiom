import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Axiom — Semantic Benchmark Compiler", description: "Contract-driven benchmark generation and verification." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

