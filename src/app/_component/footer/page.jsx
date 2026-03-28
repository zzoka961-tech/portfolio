import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0B1120] text-white mt-32 border-t border-gray-800 ">
      
      <div className="container mx-auto px-4">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="text-3xl font-bold text-blue-400 hover:text-blue-300 transition"
          >
            Mohamed Bazina
          </Link>
        </div>

        {/* Links */}
        <ul className="flex justify-center  gap-8 flex-wrap text-gray-400 text-lg mb-8">
          <li><Link href="/about" className="hover:text-blue-400 transition">About</Link></li>
          <li><Link href="/skills" className="hover:text-blue-400 transition">Skills</Link></li>
          <li><Link href="/Projected" className="hover:text-blue-400 transition">Projects</Link></li>
          <li><Link href="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
        </ul>

        {/* Social */}
        <div className="flex justify-center  gap-6 mt-20">
          
          <a href="https://www.facebook.com/share/18FJfUzpe4/" className="bg-gray-800 p-4 rounded-full hover:bg-blue-600 hover:scale-110 transition">
            <FaFacebookF />
          </a>

          <a href="https://www.instagram.com/m__bazina?igsh=MTFqbG0zZDhiNjBvcQ==" className="bg-gray-800 p-4 rounded-full hover:bg-pink-500 hover:scale-110 transition">
            <FaInstagram />
          </a>

          <a href="#" className="bg-gray-800 p-4 rounded-full hover:bg-green-500 hover:scale-110 transition">
            <FaWhatsapp />
          </a>

          <a href="https://www.linkedin.com/in/mohamed-m-bazina-78080b309?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="bg-gray-800 p-4 rounded-full hover:bg-blue-500 hover:scale-110 transition">
            <FaLinkedinIn />
          </a>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mb-6"></div>

        {/* Copyright */}
        <p className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Mohamed Bazina. All rights reserved.
        </p>

      </div>
    </footer>
  );
}