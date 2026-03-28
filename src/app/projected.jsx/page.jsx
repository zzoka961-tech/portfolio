import Link from 'next/link';
import React from 'react'

export default function Projected() {

const portfolioData = [
  {
    id: 1,
    image:'/assets/file_000000000474720a8b3c8fcd926d8482.png',
    
    title: 'E-commerce',
    github: 'https://github.com/zzoka961-tech/E-commerce',
    demo: 'https://e-commerce-y6v3.vercel.app/'
  },
  {
    id: 2,
    image:'/assets/file_0000000066b47246bc91af96d3fc9059.png',
   
    title: 'Discover animals',
    github: 'https://github.com/zzoka961-tech/animals',
    demo: ' https://zzoka961-tech.github.io/animals/'
  },
  {
    id: 3,
    image:'/assets/images (7).jpeg',
    
    title: 'social app',
    github: 'https://github.com/zzoka961-tech/social-app--to--you.',
    demo: 'social-app-to-you.vercel.app'
  },
  {
    id: 4,
   
    title: 'Portfolio Item 4',
    github: 'https://github.com/project4',
    demo: 'https://demo4.com'
  },

];

  return (
    <section id='01015' className="py-16">
       <div className="text-center ">
        <h6 className="text-gray-400">My Recent Work</h6>
        <h2 className="text-3xl font-bold text-blue-400">Projects</h2>
      </div>

     <div className="container ">
      

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {portfolioData.map((item) => (
          <div 
            key={item.id}
            className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden 
            border border-transparent 
            transition duration-300 
            hover:-translate-y-2 hover:scale-[1.02] 
            hover:border-blue-400 
            hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]"
          >
            <img 
              src={item.image} 
              alt={item.title} 
              className="w-full  h-48 object-cover"
            />

            <div className="p-4 text-center">
              <h3 className="text-white font-semibold mb-3">
                {item.title}
              </h3>

              <div className="flex justify-center gap-3">
                <a 
                  href={item.github} 
                  target="_blank"
                  className=" btn btn-primary "
                >
                  GitHub
                </a>

                <Link
                  href={item.demo} 
                  target="_blank"
                  className=" btn p-2"
                >
                  Live Demo
                </Link>
              </div>
            </div>

          </div>
        ))}

      </div>
     </div>

    </section>
  )
}