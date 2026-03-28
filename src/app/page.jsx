"use client"
import Link from "next/link";
import Image from "next/image";
import Homesocial from "./_component/home-social/page";
import About from "./about/page";
import { motion } from "framer-motion";
  import { useEffect, useState } from "react";
import Skiils from "./skills/page";
import Projected from "./projected.jsx/page";
import Services from "./services/page";
import Contact from "./contact/page";
import FloatingNav from "./_component/nav/page";

export default function Home() {
  const text = "Mohamed Bazina";

  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    // سرعة متغيرة (ده السر 👇)
    const baseSpeed = isDeleting ? 60 : 120;
    const randomDelay = Math.random() * 40; // يخليها طبيعية
    const speed = baseSpeed + randomDelay;

    if (!isDeleting && displayed.length < text.length) {
      timeout = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1));
      }, speed);
    } 
    else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length - 1));
      }, speed - 20); // المسح أسرع شوية بس مش فجأة
    } 
    else if (!isDeleting && displayed.length === text.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1200); // pause أطول
    } 
    else if (isDeleting && displayed.length === 0) {
      timeout = setTimeout(() => setIsDeleting(false), 400);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, text]);



  return (
    <>
      <div className="container relative flex flex-col items-center justify-center min-h-[80vh] text-center gap-3">
        <h4 className="text-lg text-gray-400 ">hello I`am</h4>

   <h1 className="text-4xl md:text-5xl font-bold">
      {displayed}
      <span className="ml-1 inline-block w-[2px] h-8 bg-white animate-blink"></span>
    </h1>

        <h2 className="text-xl text-gray-500">
          frontend developer
        </h2>

        <div className="flex justify-center items-center gap-4 mt-4">
          <button className="btn border rounded-lg hover:bg-gray-100 transition">
            <Link download href="/assets/Mohamed_bazina_FlowCV_Resume_2026-02-26 (1).pdf">
              Download CV
            </Link>
          </button>

          <button className="btn btn-primary bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            <Link target=" blank" href="https://api.whatsapp.com/send?phone=201015339186">let`s talk</Link>
          </button>
        </div>

     <div className="me flex justify-center -mt-10">
  <motion.img
    src="/assets/58653626-9e42-426b-a951-040c8fa53c11.png"
    width={230}
    height={400}
    alt="me"
    
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 2, ease: "easeOut" }}
  />
</div>

        <Link
          className=" hidden md:block absolute right-[-35px] bottom-[100px] rotate-90 font-bold animate-bounce"
          href="#010025"
        >
          scroll Down
        </Link>

        <Homesocial />

      </div>

      <FloatingNav/>
      <About/>
      <Skiils/>
      <Services />
      <Projected/>
      <Contact/>
    </>
  );
}