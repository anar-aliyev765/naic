import { UseFormRegisterReturn } from "react-hook-form";

export interface RadioOptionProps {
    purpose: string,
    value: string,
    register: UseFormRegisterReturn<"purpose">
}