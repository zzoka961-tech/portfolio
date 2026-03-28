"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaAward } from "react-icons/fa";
import { VscFolderLibrary } from "react-icons/vsc";
import { FiUsers } from "react-icons/fi";
import Link from "next/link";

// animation variants
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeLeft = {
  hidden: { x: -80, opacity: 0 },
  show: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 60 },
  },
};

const fadeRight = {
  hidden: { x: 80, opacity: 0 },
  show: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 60 },
  },
};

const cardVariant = {
  hidden: { y: 40, opacity: 0, scale: 0.9 },
  show: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 80 },
  },
};

export default function About() {
  return (
   <section id="010025" className="py-12 md:py-20">
  <div className="top-section">
    
    <h6 className="text-center text-sm md:text-base">Get To know</h6>

    <h2 className="text-center text-2xl md:text-3xl font-bold text-blue-400">
      About me
    </h2>

    <motion.div
      className="container mx-auto px-4 mt-10"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">

        {/* image */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center"
          variants={fadeLeft}
        >
       <div className="p-2 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500">
  <img
    src="/assets/38c156f5-94dd-469b-a392-61ff8ba7e9e8.png"
    alt=""
    className="rounded-2xl object-cover"
  />
</div>
        </motion.div>

        {/* content */}
        <motion.div
          className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-6"
          variants={fadeRight}
        >
          
          {/* cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full place-items-center md:place-items-start">
            
            <motion.div
              variants={cardVariant}
              whileHover={{ scale: 1.08 }}
              className="w-full max-w-[140px] h-28 md:h-32 flex flex-col items-center justify-center 
              p-3 md:p-4 rounded-xl border 
              backdrop-blur-md bg-white/5
              hover:bg-blue-600 hover:text-white transition duration-300 cursor-pointer"
            >
              <FaAward className="text-xl md:text-2xl mb-1 md:mb-2" />
              <h5 className="text-xs md:text-sm font-semibold">Experience</h5>
              <small className="text-[10px] md:text-xs">2+ Years</small>
            </motion.div>

            <motion.div
              variants={cardVariant}
              whileHover={{ scale: 1.08 }}
              className="w-full max-w-[140px] h-28 md:h-32 flex flex-col items-center justify-center 
              p-3 md:p-4 rounded-xl border 
              backdrop-blur-md bg-white/5
              hover:bg-blue-600 hover:text-white transition duration-300 cursor-pointer"
            >
              <VscFolderLibrary className="text-xl md:text-2xl mb-1 md:mb-2" />
              <h5 className="text-xs md:text-sm font-semibold">Projects</h5>
              <small className="text-[10px] md:text-xs">10+ Completed</small>
            </motion.div>

            <motion.div
              variants={cardVariant}
              whileHover={{ scale: 1.08 }}
              className="w-full max-w-[140px] h-28 md:h-32 flex flex-col items-center justify-center 
              p-3 md:p-4 rounded-xl border 
              backdrop-blur-md bg-white/5
              hover:bg-blue-600 hover:text-white transition duration-300 cursor-pointer"
            >
              <FiUsers className="text-xl md:text-2xl mb-1 md:mb-2" />
              <h5 className="text-xs md:text-sm font-semibold">Clients</h5>
              <small className="text-[10px] md:text-xs">5+ Happy</small>
            </motion.div>

          </div>

          {/* paragraph */}
          <motion.p
            variants={fadeRight}
            className="text-xs sm:text-sm text-gray-500 leading-relaxed text-center md:text-left max-w-md"
          >
            I am a passionate Front-End Developer focused on building responsive and user-friendly web applications. 
            I enjoy turning ideas into real digital experiences using modern technologies like React and Next.js. 
            Always eager to learn and improve, I strive to write clean, efficient code and create visually appealing interfaces.
          </motion.p>

          {/* button */}
          <motion.div variants={fadeRight}>
            <Link href="contact">
              <button className="btn btn-primary text-sm md:text-base px-4 md:px-6 py-2">
                talk me
              </button>
            </Link>
          </motion.div>

        </motion.div>

      </div>
    </motion.div>
  </div>
</section>
  );
}