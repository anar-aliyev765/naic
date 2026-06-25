"use client";

import { useState } from "react";
import RadioOption from "@/components/ui/RadioOption";
import Image from "next/image";
import { RadioOptionProps } from "@/types/RadioOption.type";

const RadioOptionArr: Omit<RadioOptionProps, "checked" | "onChange">[] = [
  { purpose: "Startup akselerasiya", value: "startup" },
  { purpose: "Təcrübə proqramı", value: "internship" },
  { purpose: "Süni İntellekt tədrisi", value: "ai_education" },
  { purpose: "Tədqiqat mərkəzi", value: "research" }
];

const Purpose = ({ onNext }: { onNext: () => void }) => {
  const [purposeOfApplication, setPurposeOfApplication] = useState<string>("");

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    
    if (!purposeOfApplication) {
      alert("Zəhmət olmasa bir seçim edin!");
      return;
    }

    onNext();
  };

  return (
    <div className="p-8 max-w-4xl mx-auto text-white">
      <div className="space-y-2 mb-6">
        <p className="text-sm text-neutral-400">Adım 1</p>
        <h6 className="font-bold text-[20px]">Müraciət məqsədini seçin</h6>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-6">
          {RadioOptionArr.map((el) => (
            <RadioOption
              key={el.value}
              purpose={el.purpose}
              value={el.value}
              checked={purposeOfApplication === el.value}
              onChange={setPurposeOfApplication}
            />
          ))}
        </div>

        <button
          type="submit"
          className="mt-10 self-start application-form-button"
        >
          Növbəti
          <Image
            src="/assets/icons/arrow.svg"
            alt=""
            width={13}
            height={11}
          />
        </button>
      </form>
    </div>
  );
};

export default Purpose;