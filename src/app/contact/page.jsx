


import { MdOutlineEmail } from 'react-icons/md'
import { RiMessengerLine } from 'react-icons/ri'
import { BsWhatsapp } from 'react-icons/bs'


export default function Contact() {
 
  
  const ContactData = [
    {
      id: 1,
      icon: <MdOutlineEmail />,
      title: "Email",
      info: "zzoka961@gmail.com",
      link: "mailto:zzoka961@gmail.com",
    },
    {
      id: 2,
      icon: <RiMessengerLine />,
      title: "Messenger",
      info: "mohamed magdy",
      link: "https://m.me/mohamed.magdy.610015",
    },
    {
      id: 3,
      icon: <BsWhatsapp />,
      title: "WhatsApp",
      info: "01015339186",
      link: "https://api.whatsapp.com/send?phone=201015339186",
    }
  ]

  return (
    <section id="contact" className="py-12 md:py-20">
      
      {/* Title */}
      <div className="text-center mb-10">
        <h6 className="text-gray-400">Get In Touch</h6>
        <h2 className="text-3xl font-bold text-blue-400">
          Contact Me
        </h2>
      </div>

      {/* Layout */}
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10">

        {/* LEFT: Cards */}
        <div className="flex flex-col justify-center items-center gap-6">
          {ContactData.map((item) => (
            <div 
              key={item.id}
              className="bg-gray-900 w-72    text-white p-6 rounded-2xl text-center hover:scale-105 hover:bg-blue-950 transition duration-300"
            >
              <div className="text-3xl text-blue-400 mb-3 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold">{item.title}</h3>

              <p className="text-gray-400 mb-3">{item.info}</p>

              <a 
                href={item.link}
                target="_blank"
                className="btn btn-primary"
              >
                Send Message
              </a>
            </div>
          ))}
        </div>

        {/* RIGHT: Form */}
     <form 
 
 
  className="flex flex-col gap-4"
>

  <input 
    type="text"
    name="user_name"
    placeholder="Your Name"
    className="p-3 rounded-lg bg-gray-900 text-white outline-none w-full h-16 hover:scale-105 hover:bg-blue-900 transition"
    required
  />

  <input 
    type="email"
    name="user_email"
    placeholder="Your Email"
    className="p-3 rounded-lg bg-gray-900 text-white outline-none h-16 hover:scale-105 hover:bg-blue-950 transition"
    required
  />

  <textarea 
    name="message"
    rows="5"
    placeholder="Your Message"
    className="p-3 rounded-lg bg-gray-900 text-white outline-none hover:scale-105 hover:bg-blue-950 transition"
    required
  />

  <button 
    type="submit"
    className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition"
  >
    Send Message
  </button>

</form>

      </div>
    </section>
  )
}