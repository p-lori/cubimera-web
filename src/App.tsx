import { useEffect, useState } from "react";
import { useLang } from "./lib/i18n";
import ErrorBoundary from "./components/ErrorBoundary";
import { Audience } from "./components/Audience";
import { Faq } from "./components/Faq";
import { Final } from "./components/Final";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Lab } from "./components/Lab";
import { Nav } from "./components/Nav";
import { Physics } from "./components/Physics";
import { Proof } from "./components/Proof";

/* Csak a gyökér és az index.html a landing — minden más útvonal
   az error/ mappába irányít (lásd public/error/*.html). */
function resolveRoute(): "home" | "404" | "500demo" {
  const path = window.location.pathname;
  if (new URLSearchParams(window.location.search).get("hiba") === "500") {
    return "500demo";
  }
  return path === "/" || path === "/index.html" ? "home" : "404";
}

export default function App() {
  const [route] = useState<"home" | "404" | "500demo">(() => resolveRoute());
  const { t } = useLang();

  useEffect(() => {
    if (route === "404") window.location.replace("/error/404.html");
    else if (route === "500demo") window.location.replace("/error/500.html");
    else document.title = t.meta.title;
  }, [route, t]);

  if (route !== "home") return null;

  return (
    <div id="top" className="min-h-screen bg-paper font-sans text-ink antialiased dark:bg-black dark:text-bone">
      <ErrorBoundary>
        <Nav />
        <main>
          <Hero />
          <HowItWorks />
          <Lab />
          <Physics />
          <Proof />
          <Audience />
          <Faq />
          <Final />
        </main>
      </ErrorBoundary>
    </div>
  );
}
