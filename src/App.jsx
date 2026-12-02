import { useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Lab from "./components/Lab";
import Physics from "./components/Physics";
import Lidar from "./components/Lidar";
import Learn from "./components/Learn";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";

export default function App() {
  const topRef = useRef(null);   // the hero needs the sticky bar's height
  return (
    <>
      <Header ref={topRef} />
      <Hero topRef={topRef} />
      <main>
        <Problem />
        <Lab />
        <Physics />
        <Lidar />
        <Learn />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
