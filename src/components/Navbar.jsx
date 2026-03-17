import { useEffect, useState } from "react";
import { assets } from "../assets/assets";


const Navbar = () => {

   const [showMobileMenu, setShowMobileMenu] = useState(false)

   useEffect(()=>{
        if(showMobileMenu){
          document.body.style.overflow = 'hidden'
        }else{
          document.body.style.overflow = 'auto'
        }
        return ()=>{
          document.body.style.overflow = 'auto'
        }
   },[showMobileMenu])

  return (
    <div className="absolute top-0 left-0 w-full z-10">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <img src={assets.logo} alt="" />
        <ul className="hidden md:flex gap-7 text-white">
          <a
            href="#Header"
            className="cursor-pointer
             hover:text-gray-400"
          >
            Home
          </a>
          <a
            href="#About"
            className="cursor-pointer
             hover:text-gray-400"
          >
            About
          </a>
          <a
            href="#Projects"
            className="cursor-pointer
             hover:text-gray-400"
          >
            Projects
          </a>
          <a
            href="#Testimomials"
            className="cursor-pointer
             hover:text-gray-400"
          >
            Testimonials
          </a>
        </ul>
        <button className="hidden md:block text-white px-8 py-2 rounded-full bg-blue-500">
          <a href="#Contact">Contact Us</a>
        </button>
        <img onClick={()=>setShowMobileMenu(true)} src={assets.menu_icon} className="md:hidden w-7 cursor-pointer" alt="" />
      </div>

     {/* mobile menu */}
<div className={`md:hidden fixed inset-0 z-50 transition-all duration-300 
  ${showMobileMenu ? "opacity-100 visible" : "opacity-0 invisible"}`}>

  {/* background overlay */}
  <div 
    onClick={() => setShowMobileMenu(false)}
    className="absolute inset-0 bg-black/70 backdrop-blur-md"
  ></div>

  {/* menu panel */}
  <div className={`absolute top-0 right-0 h-full w-[80%] max-w-sm 
    bg-gradient-to-b from-white to-gray-100 shadow-2xl p-6 
    transition-transform duration-300 
    ${showMobileMenu ? "translate-x-0" : "translate-x-full"}`}>

    {/* close button */}
    <div className="flex justify-between items-center mb-10">
      <h2 className="text-xl font-bold text-gray-800">Menu</h2>
      <img 
        onClick={() => setShowMobileMenu(false)} 
        src={assets.cross_icon} 
        className="w-6 cursor-pointer hover:rotate-90 transition duration-300" 
        alt="" 
      />
    </div>

    {/* menu items */}
    <ul className="flex flex-col gap-6 text-lg font-semibold">

      <a onClick={()=>setShowMobileMenu(false)} href="#Header"
        className="flex items-center gap-3 hover:text-blue-500 transition">
        🏠 Home
      </a>

      <a onClick={()=>setShowMobileMenu(false)} href="#About"
        className="flex items-center gap-3 hover:text-blue-500 transition">
        👩‍💻 About
      </a>

      <a onClick={()=>setShowMobileMenu(false)} href="#Projects"
        className="flex items-center gap-3 hover:text-blue-500 transition">
        💼 Projects
      </a>

      <a onClick={()=>setShowMobileMenu(false)} href="#Testimomials"
        className="flex items-center gap-3 hover:text-blue-500 transition">
        ⭐ Testimonials
      </a>

    </ul>

    {/* divider */}
    <div className="my-8 border-t"></div>

    {/* contact button */}
    <a 
      onClick={()=>setShowMobileMenu(false)} 
      href="#Contact"
      className="block text-center bg-gradient-to-r from-blue-500 to-indigo-500 
      text-white py-3 rounded-full font-medium shadow-lg 
      hover:scale-105 transition duration-300"
    >
      Contact Us 🚀
    </a>

  </div>
</div>

    </div>
  );
};

export default Navbar;
