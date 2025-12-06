import React from 'react'
import { useForm } from "react-hook-form"
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit =async (data) => {
    console.log(data)
    const userInfo={
        fullname:data.fullname,
        email:data.email,
        message:data.message
    }
    try{
    await  axios.post("https://getform.io/f/aroxlqpb",userInfo);
    toast.success("Your message has been sent");
    }catch(error){
      console.log(error);
      toast.error("Something went wrong")
    }
  }

  return (
   <>
    <div name="Contact" className='max-w-screen-2xl container mx-auto px-4 md:px-20 my-16'>
      <div className='space-y-4'>
        <h1 className='text-3xl font-bold'>Contact me</h1>
        <span>Please fill out the form below to contact me</span>
      </div>
      
      <div className="flex flex-col items-center justify-center mt-5">
        <form
          onSubmit={handleSubmit(onSubmit)}
          // If you want to use the traditional form submission:
       //   action="https://getform.io/f/aroxlqpb"
        //   method="POST"
          className="px-8 py-6 rounded-xl w-full max-w-md"
        >
          <div className="card bg-base-100 w-full shadow-2xl">
            <div className="card-body">
              <h1 className='text-xl text-gray-700'>Send Your Message</h1>
              
              <div className="space-y-4">
                {/* Full Name Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Full Name</span>
                  </label>
                  <input 
                    type="text" name="fullname"
                    className={`input input-bordered ${errors.fullname ? 'input-error' : ''}`}
                    placeholder="Enter your full name"
                    {...register("fullname", { 
                      required: "Full name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters"
                      }
                    })}
                  />
                  {errors.fullname && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.fullname.message}</span>
                    </label>
                  )}
                </div>

                {/* Email Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input 
                    type="email"  name="email"
                    className={`input input-bordered ${errors.email ? 'input-error' : ''}`}
                    placeholder="Enter your email"
                    {...register("email", { 
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                  />
                  {errors.email && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.email.message}</span>
                    </label>
                  )}
                </div>

                {/* Message Field */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Message</span>
                  </label>
                  <textarea  name="message"
                    className={`textarea textarea-bordered h-32 ${errors.message ? 'textarea-error' : ''}`}
                    placeholder="Enter your message"
                    {...register("message", { 
                      required: "Message is required",
                      minLength: {
                        value: 10,
                        message: "Message must be at least 10 characters"
                      }
                    })}
                  />
                  {errors.message && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.message.message}</span>
                    </label>
                  )}
                </div>

                {/* Submit Button */}
                <div className="form-control mt-6">
                  <button type="submit" className="btn btn-neutral">
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
     
    </div>
   <hr /> 
   </>
  )
}

export default Contact