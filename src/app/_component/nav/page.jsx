"use client";
import { FaHome, FaUser, FaHeart, FaBriefcase, FaEnvelope } from "react-icons/fa";
import { useState } from "react";
import Link from "next/link";

export default function FloatingNav() {
  const [active, setActive] = useState("/");

  const items = [
    { href: "#", icon: <FaHome /> },
    { href: "#010025", icon: <FaUser /> },
    { href: "#0100", icon: <FaHeart /> },
    { href: "#01015", icon: <FaBriefcase /> },
    { href: '#contact', icon: <FaEnvelope /> },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      
      <div className="flex items-center gap-4 px-6 py-3 rounded-full 
        bg-white/10 backdrop-blur-lg border border-white/20 shadow-lg">

        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setActive(item.href)}
            className={`flex items-center justify-center w-12 h-12 rounded-full transition
              ${
                active === item.href
                  ? "bg-cyan-400 text-black scale-110 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
                  : "text-white hover:bg-white/20"
              }`}
          >
            {item.icon}
          </Link>
        ))}

      </div>
    </div>
  );
}