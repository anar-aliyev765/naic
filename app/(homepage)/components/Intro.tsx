import Image from "next/image";

const Intro = () => {
  return (
    <section className="intro relative space-y-5">

      <div className="absolute -top-20 left-0 bg-linear-to-tr from-[#FFBBAC] via-[#E498FF] to-[#696DD4] rotate-[-23.42] h-36 w-36 rounded-full blur-3xl"></div>

      <h3 className="text-[40px] font-semibold"><span>Biz</span> kimik?</h3>

      <Image
        src="/assets/images/Home/Intro/IntroImage.png"
        alt=""
        width={373}
        height={313}
        className="rounded-2xl w-full"
      />

      <div className="flex flex-col gap-4">
          <p><span className="font-bold">Rəqəmsal İnkişaf və Nəqliyyat Nazirliyinin nəzdində</span> fəaliyyət göstərən <span className="font-bold">Azərbaycan Süni İntellekt Laboratoriyası (AI Lab)</span> ölkəmizdə süni intellekt sahəsində tədqiqat və inkişafı təşviq edir. Laboratoriyamız, süni intellekt texnologiyalarının tətbiqi ilə rəqəmsal transformasiyanı sürətləndirməyi hədəfləyir.</p>

          <div className="space-y-5 flex justify-between">
              <p><span className="text-[64px] text-white font-semibold">307</span><br/>Əməkdaş</p>
              <p><span className="text-[64px] text-white font-semibold">4</span><br/>Uğurlu layihə</p>
          </div>
      </div>
    </section>
  )
}

export default Intro