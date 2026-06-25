import Image from "next/image";

const Intro = () => {
  return (
    <section className="space-y-5">
        <h3 className="text-[40px]">Biz kimik?</h3>

        <Image
          src="/Home/Intro/IntroImage.png"
          alt=""
          width={373}
          height={313}
          className="rounded-2xl"
        />

        <div className="flex flex-col gap-4">
            <p><span className="font-bold">Rəqəmsal İnkişaf və Nəqliyyat Nazirliyinin nəzdində fəaliyyət göstərən Azərbaycan Süni İntellekt Laboratoriyası (AI Lab)</span> ölkəmizdə süni intellekt sahəsində tədqiqat və inkişafı təşviq edir. Laboratoriyamız, süni intellekt texnologiyalarının tətbiqi ilə rəqəmsal transformasiyanı sürətləndirməyi hədəfləyir.</p>

            <div className="space-y-5 flex justify-between">
                <p><span className="text-[64px]">307</span><br/>Əməkdaş</p>
                <p><span className="text-[64px]">4</span><br/>Uğurlu layihə</p>
            </div>
        </div>
    </section>
  )
}

export default Intro