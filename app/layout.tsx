import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { PatientStoreProvider } from "@/components/providers/patient-store";

export const metadata: Metadata = {
  title: "Patient Registration System",
  description: "Frontend assignment built with Next.js and TypeScript"
};

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/register", label: "Register Patient" },
  { href: "/patients", label: "Patient List" }
];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PatientStoreProvider>
          <div className="site-shell">
            <header className="topbar">
              <div>
                <p className="eyebrow">CareDesk UI Assessment</p>
                <Link className="brand" href="/">
                  Patient Registration System
                </Link>
              </div>
              <nav className="topnav" aria-label="Primary">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </nav>
            </header>
            <main className="page-shell">{children}</main>
          </div>
        </PatientStoreProvider>
      </body>
    </html>
  );
}
