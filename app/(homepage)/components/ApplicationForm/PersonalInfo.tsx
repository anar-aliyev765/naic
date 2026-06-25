"use client";

import { InputProps } from '@/types/Input.type';
import Input from '@/components/ui/Input';
import TextArea from '@/components/ui/TextArea';
import Image from 'next/image';

interface PersonalInfoProps {
  onNext: () => void;
  onBack: () => void;
}

const iconsFolder = "/assets/icons/";

const inputsArr: InputProps[] = [
  {
    type: "text",
    placeholder: "Ad Soyad",
    errorMsg: "Yalnis text formati",
    iconPath: iconsFolder.concat("/user.svg"),
    iconAlt: ""
  },
  {
    type: "email",
    placeholder: "Mail",
    errorMsg: "Yalnis text formati",
    iconPath: iconsFolder.concat("/sms.svg"),
    iconAlt: ""
  },
  {
    type: "phone",
    placeholder: "Phone",
    errorMsg: "Yalnis text formati",
    iconPath: iconsFolder.concat("/call-calling.svg"),
    iconAlt: ""
  },
  {
    type: "file",
    placeholder: "Ad Soyad",
    errorMsg: "Yalnis text formati",
    iconPath: iconsFolder.concat("/document-upload.svg"),
    iconAlt: ""
  } 
];

const PersonalInfo = ({ onNext, onBack }: PersonalInfoProps) => {
  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    // Validate your personal details inputs here if needed
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className='p-8'>
      <div className="space-y-2 mb-6">
        <p className="text-sm text-neutral-400">Adım 2</p>
        <h6 className="font-bold text-[20px]">Şəxsi məlumatlar</h6>
      </div>
      
      <div className='grid gap-6 lg:grid-cols-2'>
        {inputsArr.map((input) => (
          <Input
            key={input.iconPath}
            type={input.type}
            placeholder={input.placeholder}
            iconPath={input.iconPath}
            iconAlt={input.iconAlt}
          />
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