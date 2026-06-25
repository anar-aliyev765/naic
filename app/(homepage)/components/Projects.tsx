import Image from "next/image";

// Can be implemented more dynamically
const projectImagesFolder = '/Home/Projects';

const projectImagesPath = [
    '/project1.png',
    '/project2.png',
    '/project3.png',
    '/project4.png'
].map((path) => {
    return projectImagesFolder.concat(path);
});

const Projects = () => {
    return (
        <section className="projects relative space-y-5">
            <div className="absolute top-3 left-50 bg-linear-to-tr from-[#FFBBAC] via-[#E498FF] to-[#696DD4] rotate-[-23.42] h-36 w-36 rounded-full blur-3xl"></div>


            <h3 className='text-[40px] font-bold'>Əsas <span>layihələr</span></h3>
            <p>Azərbaycan Süni İntellekt Laboratoriyası olaraq həyata keçirilən bütün layihələr süni intellekt texnologiyalarına əsaslanır. Layihələrin məqsədi istifadəçilərin işlərini daha asan, effektiv və əlçatan hala gətirməkdir.</p>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
                {projectImagesPath.map((path) => (
                    <Image
                        key={path}
                        src={path}
                        alt=""
                        width={342}
                        height={365}
                        className="rounded-2xl w-full aspect-square object-cover"
                    />
                ))}
            </div>
        </section>
    )
}

export default Projects