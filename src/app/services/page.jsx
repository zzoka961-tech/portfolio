"use client";
import { FaCode, FaRocket, FaPalette } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: <FaPalette />,
      title: "Web Design",
      desc: "Design modern and responsive UI with clean user experience.",
    },
    {
      icon: <FaRocket />,
      title: "Fast Performance",
      desc: "Optimized websites with fast loading and smooth interactions.",
    },
    {
      icon: <FaCode />,
      title: "Clean Code",
      desc: "Write scalable and maintainable code using best practices.",
    },
  ];

  return (
    <section id="0100" className="pt-32 pb-24  text-white  border-gray-800">
      
      {/* Title */}
      <div className="text-center mb-20">
        <h5 className="text-gray-400 text-lg mb-2">What I Offer</h5>
        <h2 className="text-4xl md:text-5xl font-bold text-blue-400">
          Services
        </h2>
      </div>

      {/* Cards */}
      <div className="container mx-auto  px-4 grid md:grid-cols-3 gap-10">
        
        {services.map((item, index) => (
          <div
            key={index}
            className="group h-50 bg-white/5 border border-white/10 rounded-2xl p-10 transition duration-300 hover:scale-105 hover:border-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
          >
            
            {/* Icon */}
            <div className="text-5xl mb-6  text-blue-400 group-hover:text-white transition flex justify-center items-center h-25 flex-col">
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-semibold mb-4 text-center group-hover:text-white">
              {item.title}
            </h3>

            {/* Desc */}
            <p className="text-gray-400 text-lg leading-relaxed text-center group-hover:text-white transition">
              {item.desc}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}