import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useStore } from '../COMPONENTS/zustand';
import { toast } from "react-toastify"

export default function SignUp() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const setIsLogin = useStore((state) => state.setIsLogin)

  const yuborish = (data) => {
    console.log(data);
    setIsLogin(true); // Endi bu xato bermaydi
    toast.success("Mufaqqiyatli kirish!");
  }

  const [isHiddenPassword, setIsHiddenPassword] = useState(false)
  const [isHiddenConfirmPassword, setIsHiddenConfirmPassword] = useState(false)

  return (
    <React.Fragment>
      <div className='w-full h-screen flex justify-center items-center bg-indigo-500 transition-colors duration-300 ease-in-out'>
        <form
          onSubmit={handleSubmit(yuborish)}
          className='w-100 flex flex-col gap-5 border rounded-2xl p-5 bg-white shadow-xl'
        >
          {/* Name */}
          <label className='flex flex-col gap-2 relative'>
            Name:
            <input
              {...register('name', { required: "Bo'sh joy qolmasin" })}
              className='border-2 rounded-[5px] px-2 py-1'
              type='text'
              placeholder='Ismingizni kiriting...'
            />
            {errors.name && <span className='text-red-500 absolute left-0 -bottom-4 text-[12px]'>{errors.name.message}</span>}
          </label>

          {/* Age */}
          <label className='flex flex-col gap-2 relative'>
            Age:
            <input
              {...register('age', {
                required: "Bo'sh joy qolmasin",
                maxLength: { value: 3, message: "Ko'pida 3ta son kiriting" },
                pattern: { value: /^[0-9]+$/, message: "Faqat son kiriting" }
              })}
              className='border-2 rounded-[5px] px-2 py-1'
              type='number'
              placeholder='Yoshingizni kiriting...'
            />
            {errors.age && <span className='text-red-500 absolute left-0 -bottom-4 text-[12px]'>{errors.age.message}</span>}
          </label>

          {/* Email */}
          <label className='flex flex-col gap-2 relative'>
            Email:
            <input
              {...register('email', {
                required: "Bo'sh joy qolmasin",
                pattern: { value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/, message: "To'g'ri formatda kiriting..." }
              })}
              className='border-2 rounded-[5px] px-2 py-1'
              type='email'
              placeholder='Emailingizni kiriting...'
            />
            {errors.email && <span className='text-red-500 absolute left-0 -bottom-4 text-[12px]'>{errors.email.message}</span>}
          </label>

          {/* Password */}
          <label className='flex flex-col gap-2 relative'>
            Password:
            <input
              {...register('password', {
                required: "Bo'sh joy qolmasin",
                minLength: { value: 8, message: "Kamida 8ta belgi" },
                maxLength: { value: 16, message: "Ko'pi bilan 16ta belgi" }
              })}
              className='border-2 rounded-[5px] px-2 py-1'
              type={isHiddenPassword ? "text" : "password"}
              placeholder='Passwordingizni kiriting...'
            />
            <div className='absolute bottom-3 right-3 cursor-pointer'>
              {isHiddenPassword ? <FaEyeSlash onClick={() => setIsHiddenPassword(false)} /> : <FaEye onClick={() => setIsHiddenPassword(true)} />}
            </div>
            {errors.password && <span className='text-red-500 absolute left-0 -bottom-4 text-[12px]'>{errors.password.message}</span>}
          </label>

          {/* Confirm Password */}
          <label className='flex flex-col gap-2 relative'>
            Confirm Password:
            <input
              {...register('confirm_password', {
                required: "Bo'sh joy qolmasin",
                validate: (value) => value === watch("password") || "Parol bir xil emas!"
              })}
              className='border-2 rounded-[5px] px-2 py-1'
              type={isHiddenConfirmPassword ? "text" : "password"}
              placeholder='Passwordingizni qayta kiriting...'
            />
            <div className='absolute bottom-3 right-3 cursor-pointer'>
              {isHiddenConfirmPassword ? <FaEyeSlash onClick={() => setIsHiddenConfirmPassword(false)} /> : <FaEye onClick={() => setIsHiddenConfirmPassword(true)} />}
            </div>
            {errors.confirm_password && <span className='text-red-500 absolute left-0 -bottom-4 text-[12px]'>{errors.confirm_password.message}</span>}
          </label>

          <button className='bg-green-500 text-white py-2 rounded-[5px] hover:bg-green-600 active:scale-95 transition-all'>Yuborish</button>
        </form>
      </div>
    </React.Fragment>
  )
}