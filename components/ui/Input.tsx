import { InputProps } from "@/types/Input.type";
import Image from "next/image";
import { type Ref, forwardRef } from "react";

const Input = forwardRef(({ type, placeholder, iconPath, iconAlt, ...rest }: Partial<InputProps> & React.InputHTMLAttributes<HTMLInputElement>, ref: Ref<HTMLInputElement>) => {
  return (
    <div className="w-full lg:max-w-126 min-w-100 p-0.5 flex justify-center items-center rounded-[17px] has-focus:bg-linear-to-br has-focus:from-[#696DD4] has-focus:via-[#E498FF] has-focus:to-[#FFBBAC]">
        <label htmlFor='' className="bg-[#1F1F1F] text-white py-4 px-6 flex justify-between items-center rounded-[16px] w-full border border-neutral-700">
          <input
            type={type}
            placeholder={placeholder}
            ref={ref}
            {...rest}
            className='w-full focus:outline-none'
          />
          <Image
            src={iconPath!}
            alt={iconAlt!}
            width={24}
            height={24}
          />
        </label>
    </div>
  )
})

export default Input