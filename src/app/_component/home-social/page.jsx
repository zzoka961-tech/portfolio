import Link from 'next/link'
import React from 'react'

import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";

export default function Homesocial() {
  return (
    <div className='Homesocial absolute left-0 bottom-20 flex flex-col items-center gap-4 mt-6 
    after:content-[""] after:w-[2px] after:h-10 after:bg-black after:mt-2'>
      
        <Link href="https://www.linkedin.com/in/mohamed-m-bazina-78080b309?utm_source=share_via&utm_content=profile&utm_medium=member_android" target='blank' className="text-xl hover:scale-110 transition">
          <FaLinkedin />
        </Link>

        <Link href="https://github.com/zzoka961-tech" target='blank' className="text-xl hover:scale-110 transition">
          <FaGithub />
        </Link>

        <Link href="*" target='blank' className="text-xl hover:scale-110 transition">
          <FaDribbble />
        </Link>

    </div>
  )
}