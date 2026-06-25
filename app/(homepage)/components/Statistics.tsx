const statisticsData = [
    {
        total: "4",
        title: "Ugurlu layihe"
    },
    {
        total: "10K+",
        title: "Icma uzvleri"
    },
    {
        total: "3",
        title: "Tehsil programlari"
    },
    {
        total: "800+",
        title: "Mezunlar"
    }
];

const Statistics = () => {
    return (
        <section className='my-20 grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] grid-rows-none gap-4'>
            {statisticsData.map((data) => (
                <div className="flex justify-center items-center flex-col p-6 text-center" key={data.title}>
                    <h3 className='text-[30px] font-bold'>{data.total}</h3>
                    <p>{data.title}</p>
                </div>
            ))}
        </section>
    )
}

export default Statistics