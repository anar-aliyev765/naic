import BlogList from "./BlogList"

const Blog = () => {
  return (
    <section className='blog space-y-14'>
      <h3 className='text-[40px] font-bold'>Ən son Süni İntellekt <span>xəbərləri</span>  təqdimatımızda.</h3>
      <BlogList />
      <button className='text-white font-bold px-8 py-6 rounded-2xl border border-white/13'>Hamisina bax</button>
    </section>
  )
}

export default Blog