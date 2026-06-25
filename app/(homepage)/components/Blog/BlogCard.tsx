import Image from "next/image";

const BlogCard = () => {
  return (
    <>
        {/* Static Bloq Card without image used only as an example */}
        <div className='relative w-68 shrink-0 rounded-3xl border border-neutral-300 overflow-hidden pointer-events-none'>
          {/* Arrow */}
          <div className="absolute has-hover:-top-10 has-hover:-right-10 top-4 right-4 flex-center bg-[#ffffff]/4 rounded-xl border p-2">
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
    </>
  )
}

export default BlogCard