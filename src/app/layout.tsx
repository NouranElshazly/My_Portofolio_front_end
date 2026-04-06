import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/styles/navbar.css";
import "@/styles/hero.css";
import "@/styles/about.css";
import "@/styles/skills.css";
import "@/styles/projects.css";
import "@/styles/contact.css";
import "@/styles/footer.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Portfolio | Full Stack Developer",
  description: "Full Stack Developer specializing in Python, Django, React & Next.js",
  keywords: ["full stack developer", "django", "react", "nextjs", "python", "portfolio"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1a1a1a",
              color: "#fff",
              border: "1px solid rgba(255,107,0,0.3)",
              fontFamily: "DM Sans, sans-serif",
            },
            success: { iconTheme: { primary: "#FF6B00", secondary: "#000" } },
          }}
        />
      </body>
    </html>
  );
}
