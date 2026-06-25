const Subscibe = () => {
    return (
        <section className="bg-[#696DD4] px-6 py-12 space-y-9">
            <h4 className="font-bold text-[26px]">
                Süni İntellekt yeniliklərindən xəbərdar olmaq üçün abonə ol
            </h4>

            <form className="w-full flex items-center gap-2">
                <input
                    type="email"
                    placeholder='E-poct daxil et'
                    className="rounded-xl flex-1 min-w-0 placeholder:text-white bg-white/20 py-4 px-6"
                />
                <button className="bg-white min-w-30 text-black font-bold rounded-xl py-4 px-6 whitespace-nowrap">Abune ol</button>
            </form>
        </section>
    )
}

export default Subscibe