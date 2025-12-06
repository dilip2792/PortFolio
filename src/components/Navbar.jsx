import React from 'react'
import pic from "../../public/photo.avif"
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { useState } from 'react';
import { Link } from 'react-scroll';

const Navbar = () => {
    const [menu, setMenu] = useState(false);
    const navItems=[
        {
            id:1,
            text:"Home"
        },
        {
            id:2,
            text:"About"
        },
        {
            id:3,
            text:"Portfolio"
        },
        {
            id:4,
            text:"Experiance"
        },
        {
            id:5,
            text:"Contact"
        }
    ]
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto h-16 px-4 md:px-20 shadow-md fixed top-0 left-0 right-0 z-50 bg-white'>
       <div className='flex justify-between items-center h-16'>
         <div className='flex space-x-2'>
            <img src={pic} className='h-12 w-12 rounded-full' alt="" />
            <h1 className='font-semibold text-2xl cursor-pointer'>Akhi<span className='text-green-500'>l</span>
            <p className='text-sm'>Web Developer</p>
            </h1>
        </div>
        {/*Desktop Navbar */}
        <div>
            <ul className='md:flex hidden space-x-8'>
               {navItems.map(({id,text})=>(
                <li className='hover:scale-105 hover:cursor-pointer' key={id}>
                  <Link to={text} 
                  smooth={true}
                  duration={500}
                  offset={-70}
                  activeClass='active'
                  >{text}</Link>
                  </li>
               ))}
            </ul>
          <div className='md:hidden' onClick={()=>setMenu(!menu)}>{menu?<MdClose  size={24} />:<FiMenu size={24} />
}  </div>
        </div>
       </div>
       {/* Mobile Navbar */}
      {menu && (
         <div className='bg-white'>
        <ul className='md:hidden flex flex-col h-screen items-center justify-center space-y-3'>
              {navItems.map(({id,text})=>(
                <li className='hover:scale-105 font-semibold hover:cursor-pointer' key={id}>
                   <Link
                   onClick={()=>setMenu(!menu)}
                   to={text} 
                  smooth={true}
                  duration={500}
                  offset={-70}
                  activeClass='active'
                  >{text}</Link>
                  </li>
               ))}
        </ul>
       </div>
      )}
    </div>
    </>
  )
}

export default Navbar