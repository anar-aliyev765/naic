import Image from "next/image";
import type { RadioOptionProps } from "@/types/RadioOption.type";

const RadioOption = ({ purpose, value, checked, onChange }: RadioOptionProps) => {
  return (
    <div className={`w-full lg:max-w-126 min-w-100 p-0.5 flex justify-center items-center rounded-[20px] ${
      checked ? "bg-linear-to-r from-[#696DD4] via-[#E498FF] to-[#FFBBAC]" : ""
    }`}>
      <div className="bg-[#1F1F1F] text-white p-5 pr-8 flex gap-5 items-center rounded-[19px] w-full">
        <label className="flex items-center cursor-pointer relative select-none">
          <input 
            type="radio" 
            name="purpose"
            value={value}
            checked={checked}
            onChange={() => onChange(value)}
            className="peer absolute opacity-0 w-0 h-0 cursor-pointer" 
          />

          <span className="w-10 h-10 rounded-full bg-transparent border-7 border-neutral-600 flex items-center justify-center transition-all duration-200 peer-checked:border-[#696DD4] peer-checked:bg-[#696DD4] [&_img]:hidden peer-checked:[&_img]:block">
            <Image
              src="/assets/icons/round-check.svg"
              alt="Checked"
              width={24}
              height={24}
            />
          </span>
        </label>
        
        <p className="font-medium select-none">{purpose}</p>
      </div>
    </div>
  );
};

export default RadioOption;