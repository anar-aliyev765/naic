"use client";

import { useState } from "react";
import PersonalInfo from "./PersonalInfo";
import Purpose from "./Purpose";
import Image from "next/image";

const ApplicationForm = () => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  return (
    <section className="application-form space-y-8">
      <h3 className="text-[40px] font-bold leading-15">
        Müraciətlərin <span className="gradient-text">qəbulu</span>
      </h3>

      <div className="bg-[#141414] p-4 rounded-3xl space-y-10">
        {currentStep === 1 && (
          <Purpose onNext={() => setCurrentStep(2)} />
        )}
        
        {currentStep === 2 && (
          <PersonalInfo onNext={() => setCurrentStep(3)} onBack={() => setCurrentStep(1)} />
        )}
        
        {currentStep === 3 && (
          <div className="p-8 text-white text-center space-y-9 flex flex-col items-center">
            <Image
              src="/assets/icons/images/shared/successIcon.png"
              alt=""
              width={124}
              height={124}
            />

            <div className="space-y-4">
              <h3 className="font-bold text-3xl">Mesajınız uğurla göndərilmişdir!</h3>
              <p>Ən qısa müddətdə əmkdaşlarımız sizə geri dönüş edəcək.</p>
            </div>

            <button className="application-form-button">
              Aydindir
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ApplicationForm;