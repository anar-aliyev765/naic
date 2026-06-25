import Image from "next/image";

const detailsImagePath = "/assets/images/Home/Details/";

const Details = () => {
    return (
        <section id="details" className="relative my-10 flex flex-col justify-center items-center gap-6">
            <h3 className="text-[24px] font-semibold">Azərbaycanda <span>Süni İntellekt</span> sahəsində innovativ həllər yaradarıq.</h3>

            <div className="absolute top-10 right-10 bg-linear-to-tr from-[#FFBBAC] via-[#E498FF] to-[#696DD4] rotate-[-23.42] h-36 w-36 rounded-full blur-3xl"></div>

            <div>
                <h4>Süni İntellekt tətqiqatları</h4>
                <p>Süni intellekt alqoritmləri, maşın öyrənməsi və təbii dil emalı üzrə qabaqcıl tədqiqatlar aparırıq.</p>
                <Image
                    src={detailsImagePath.concat("ai-lab-sayt1.png")}
                    alt="First detail image"
                    width={219}
                    height={219}
                />
            </div>
            <div>
                <h4>Süni İntellekt əsaslı layihələr</h4>
                <p>Süni İntellekt əsaslı layihələrin yaradılması və inkişafını təmin edirik.</p>
                <Image
                    src={detailsImagePath.concat("ai-lab-sayt2.png")}
                    alt="First detail image"
                    width={219}
                    height={219}
                />
            </div>
            <div>
                <h4>Süni İntellekt tədris proqramı</h4>
                <p>Süni intellektin dərinliklərinə qədər anlayışları özündə birləşdirən tədris proqramları təklif edirik.</p>
                <Image
                    src={detailsImagePath.concat("ai-lab-sayt3.png")}
                    alt="First detail image"
                    width={219}
                    height={219}
                />
            </div>
        </section>
    )
}

export default Details