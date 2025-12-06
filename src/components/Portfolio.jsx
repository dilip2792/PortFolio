import React from 'react'
import java from "../../public/java.png";
import python from "../../public/python.webp";
import mongoDB from "../../public/mongodb.jpg";
import express from "../../public/express.png";
import reactjs from "../../public/reactjs.png";
import nodejs from "../../public/node.png";

const Portfolio = () => {
    const cardItems =[
        {
            id:1,
            logo:java,
            name:"Java"
        },
        {
            id:2,
            logo:python,
            name:"Python"
        },
        {
            id:3,
            logo:mongoDB,
            name:"MongoDB"
        },
        {
            id:4,
            logo:express,
            name:"Express"
        },
        {
            id:5,
            logo:reactjs,
            name:"Reactjs"
        },
        {
            id:6,
            logo:nodejs,
            name:"Nodejs"
        }
    ]
  return (
    <div name="Portfolio" className='max-w-screen-2xl container mx-auto px-4 md:px-20 mt-10'>
       <div>
        <h1 className='text-3xl font-bold mb-5'>Portfolio</h1>
        <span className='underline font-semibold'>Featured Projects</span>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-3 my-5'> 
           {
             cardItems.map(({id,logo,name})=>(
                <div className='md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300' key={id}>
                    <img src={logo} className='w-[120px] h-[120px] p-1 rounded-full border-[2px]' alt="" />
                    <div>
                        <div className='font-bold text-xl mb-2'>{name}</div>
                        <p className='px-2 text-gray-700'>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
                    </div>
                    <div className='flex mt-4 gap-3 justify-center'>
                        <button className='text-md rounded-md font-bold hover:bg-blue-700  cursor-pointer px-3 py-2 bg-blue-400 text-white'>Video</button>
                        <button className='text-md rounded-md font-bold hover:bg-green-700 cursor-pointer  px-3 py-2 bg-green-400 text-white'>Source code</button>
                    </div>
                </div>
            ))
           }
        </div>
       </div>
    </div>
  )
}

export default Portfolio