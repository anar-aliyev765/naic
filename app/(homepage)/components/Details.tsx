import Image from "next/image";

const Details = () => {
    return (
        <section id="details" className="my-10 flex flex-col justify-center items-center gap-6">
            <h3 className="text-3xl">Azərbaycanda Süni İntellekt sahəsində innovativ işlər görürük.</h3>

            <div>
                <h4>Süni İntellekt tətqiqatları</h4>
                <p>Süni intellekt alqoritmləri, maşın öyrənməsi və təbii dil emalı üzrə qabaqcıl tədqiqatlar aparırıq.</p>
                <Image src="/Home/Details/ai-lab-sayt1.png" alt="First detail image" width={219} height={219} />
            </div>
            <div>
                <h4>Süni İntellekt əsaslı layihələr</h4>
                <p>Süni İntellekt əsaslı layihələrin yaradılması və inkişafını təmin edirik.</p>
                <Image src="/Home/Details/ai-lab-sayt2.png" alt="First detail image" width={219} height={219} />
            </div>
            <div>
                <h4>Süni İntellekt tədris proqramı</h4>
                <p>Süni intellektin dərinliklərinə qədər anlayışları özündə birləşdirən tədris proqramları təklif edirik.</p>
                <Image src="/Home/Details/ai-lab-sayt3.png" alt="First detail image" width={219} height={219} />
            </div>
        </section>
    )
}

export default Details