import Image from "next/image";

const Blog = () => {
  return (
    <section className='space-y-14'>
      <h3 className='text-[40px] font-bold'>Ən son Süni İntellekt xəbərləri  təqdimatımızda.</h3>

      <div className='news-container'>

        {/* Static Bloq Card without image used only as an example */}
        <div className='relative w-68 rounded-3xl border border-neutral-300 overflow-hidden'>
          {/* Arrow */}
          <div className="absolute has-hover:-top-10 has-hover:-right-10 top-4 right-4 flex-center bg-transparent rounded-lg border p-2">
            <Image
              src="/ui/arrow-right45.svg"
              alt=""
              width={24}
              height={24}
            />
          </div>

          <Image
            src="/Blog/blogExample.png"
            alt=""
            width={271}
            height={272}
          />
          <div className="p-6 space-y-5">
            <h5 className='text-[18px] font-bold'>Stay updated with the newest development</h5>
            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</p>
          </div>
        </div>
      </div>

      <button className='text-white font-bold px-8 py-6 rounded-2xl border border-white/13'>Hamisina bax</button>
    </section>
  )
}

export default Blog