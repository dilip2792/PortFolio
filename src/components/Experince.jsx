import React from 'react'
import html from "../../public/html.png";
import css from "../../public/css.jpg";
import java from "../../public/java.png";
import javascript from "../../public/javascript.png";
import oracle from "../../public/oracle.png";
import spring from "../../public/spring.png";
import springBoot from "../../public/springBoot.jpg";
const Experince = () => {
    const cardItems =[
            {
                id:1,
                logo:java,
                name:"Java"
            },
            {
                id:2,
                logo:html,
                name:"HTML"
            },
            {
                id:3,
                logo:css,
                name:"CSS"
            },
            {
                id:4,
                logo:javascript,
                name:"JavaScript"
            },
            {
                id:5,
                logo:oracle,
                name:"Oracle"
            },
            {
                id:6,
                logo:spring,
                name:"Spring"
            },
             {
                id:7,
                logo:springBoot,
                name:"SpringBoot"
            }
        ]
  return (
    <div name="Experiance" className='max-w-screen-2xl container mx-auto px-4 md:px-20 my-16'>
        <div className='space-y-4'>
            <h1 className='text-3xl font-bold mt-10'>Experiance</h1>
            <p className=''>I've more than 2 years of experiance in below technologies.</p>
        </div>
        <div className='grid justify-center grid-cols-2 gap-3 md:grid-cols-5'>
            {
                cardItems.map(({id,logo,name})=>(
                    <div className='flex flex-col justify-center rounded-full items-center md:w-[200px] md:h-[200px] shadow-md p-1 cursor-pointer hover:scale-110 duration-300' key={id}>
                        <img src={logo} className=' w-[150px]   rounded-full ' alt="" />
                        <span className=''>{name}</span>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Experince