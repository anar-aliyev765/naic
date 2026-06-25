"use client";

import { InputProps } from '@/types/Input.type';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Image from 'next/image';
import { useForm } from 'react-hook-form';

interface PersonalInfoProps {
  onNext: () => void;
  onBack: () => void;
}

const iconsFolder = "/assets/icons/";

const inputsArr: InputProps[] = [
  {
    name: "fullName",
    type: "text",
    placeholder: "Ad Soyad",
    errorMsg: "Yalnis text formati",
    iconPath: iconsFolder.concat("/user.svg"),
    iconAlt: ""
  },
  {
    name: "email", 
    type: "email",
    placeholder: "Mail",
    errorMsg: "Yalnis mail formati",
    iconPath: iconsFolder.concat("/sms.svg"),
    iconAlt: ""
  },
  {
    name: "phone",
    type: "tel",
    placeholder: "Phone",
    errorMsg: "Yalnis phone formati",
    iconPath: iconsFolder.concat("/call-calling.svg"),
    iconAlt: ""
  },
  {
    name: "file",
    type: "file",
    placeholder: "Ad Soyad",
    errorMsg: "Yalnis file formati",
    iconPath: iconsFolder.concat("/document-upload.svg"),
    iconAlt: ""
  } 
];

const PersonalInfo = ({ onNext, onBack }: PersonalInfoProps) => {

  const {
    register,
    handleSubmit,
    formState: { errors } 
  } = useForm();

  return (
    <form onSubmit={handleSubmit(onNext)} className='p-8'>
      <div className="space-y-2 mb-6">
        <p className="text-sm text-neutral-400">Adım 2</p>
        <h6 className="font-bold text-[20px]">Şəxsi məlumatlar</h6>
      </div>
      
      <div className='grid gap-6 lg:grid-cols-2'>
        {inputsArr.map((input) => (
          <div
            key={input.iconPath}
          >
            <Input
              type={input.type}
              placeholder={input.placeholder}
              iconPath={input.iconPath}
              iconAlt={input.iconAlt}
              {...register(input.name, {
                required: {
                  value: true,
                  message: input.errorMsg
                }
              })}
            />
            <p className="error-msg mt-3">{errors && errors[input.type]?.message?.toString()}</p>
          </div>
        ))}
        <TextArea />
      </div>

      <div className="flex gap-4 mt-10">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-4 rounded-2xl font-semibold border border-neutral-700 text-neutral-300 hover:bg-neutral-900 transition-all active:scale-98"
        >
          Geri
        </button>

        <button
          type="submit"
          className='application-form-button'
        >
          Müraciət et
          <Image
            src="/assets/icons/arrow.svg"
            alt=""
            width={13}
            height={11}
          />
        </button>
      </div>
    </form>
  );
};

export default PersonalInfo;