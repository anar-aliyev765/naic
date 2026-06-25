import { InputProps } from '@/types/Input.type';

const iconsFolder = "/assets/icons/";

export const inputsArr: InputProps[] = [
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