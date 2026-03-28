"use client" 
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
export default function Skills() {

const SkillsData = [
  {
    id: 1,
    image:'/assets/css3.svg',
    title: 'CSS',
    disc: 'Styling & Layout',
  },
  {
    id: 2,
    image: '/assets/html.svg',
    title: 'HTML',
    disc: 'Structure of Web صفحات',
  },
  {
    id: 3,
    image: '/assets/bootstrap-5-logo-icon.webp',
    title: 'JavaScript',
    disc: 'Logic & Interaction',
  },
  {
    id: 4,
    image: '/assets/javascript.svg',
    title: 'JavaScript',
    disc: 'Logic & Interaction',
  },
  
  {
    id: 5,
    image: '/assets/react.svg',
    title: 'React',
    disc: 'Frontend Library',
  },
  {
    id: 6,
    image:'/assets/nextjs-icon.svg',
    title: 'Next.js',
    disc: 'React Framework',
  },
  {
    id: 7,
    image: '/assets/tailwindcss.svg',
    title: 'TailwindCSS',
    disc: 'Utility-First CSS',
  },
  {
    id: 8,
    image: '/assets/github-icon.svg',
    title: 'GitHub',
    disc: 'Code Hosting',
  },
  {
    id: 9,
    image: '/assets/git-icon.svg',
    title: 'Git',
    disc: 'Version Control',
  },
];

  return (
   <>
     <section className='skills '>

       <div className="top-section ">
        <h6 className="text-center text-sm md:text-base">what skills I Have</h6>

        <h2 className="text-center text-2xl md:text-3xl font-bold text-blue-400">
          My Expreience
        </h2>
      </div>

      <div className="container">
        <div className="card-skiils">
          <div className="icon">
<div className="overflow-hidden w-full">
  <div className="flex  md:gap-3 animate-scroll">

    {[...SkillsData, ...SkillsData].map((item, index) => (
      <div 
        key={index}
        className="min-w-[18%] md:min-w-[200px] md:min-h-[200px]  flex flex-col items-center text-center p-5 rounded-2xl 
        bg-white/5 backdrop-blur-md 
        border border-transparent 
        transition duration-300 
        hover:-translate-y-2 hover:scale-105 
        hover:border-blue-400 
        hover:bg-blue-500/10 
        hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]"
      >
        <img src={item.image} alt={item.title} className="w-80  mb-3 m-10 " />

        <h3 className="text-white font-semibold text-sm">
          {item.title}
        </h3>

        <span className="text-gray-400 text-xs">
          {item.disc}
        </span>
      </div>
    ))}

  </div>
</div>
          </div>
        </div>
      </div>

     </section>
   </>
  )
}