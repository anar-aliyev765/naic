import Image from "next/image";

const socialMediaIconsFolder = "/assets/icons/";

const socialMedias = [
    {
        pathToIcon: socialMediaIconsFolder.concat('Facebook.svg'),
        title: "Facebook"
    },
    {
        pathToIcon: socialMediaIconsFolder.concat('Twitter.svg'),
        title: "Twitter"
    },
    {
        pathToIcon: socialMediaIconsFolder.concat('Instagram.svg'),
        title: "Instagram"
    },
    {
        pathToIcon: socialMediaIconsFolder.concat('LinkedIn.svg'),
        title: "LinkedIn"
    },
    {
        pathToIcon: socialMediaIconsFolder.concat('YouTube.svg'),
        title: "YouTube"
    }  
];

const Footer = () => {
    return (
        <footer className='mt-16 px-6 space-y-10'>

            <div className="flex items-center gap-4">
                <Image
                    src="/assets/logos/naicLogo.svg"
                    alt="National Artificial Intelligence Center"
                    width={57.4}
                    height={44}
                />
                <h6 className="text-base font-semibold max-w-50">Azerbaijan Artificial Intelligence Lab</h6>
            </div>

            <hr className="border-neutral-700" />

            <p>Bütün hüquqlar qorunur @ {new Date().getFullYear()} AILab</p>

            <div className="social-media flex flex-wrap gap-4.5">
                {socialMedias.map((sm) => (
                    <div
                        key={sm.title}
                        className="flex items-center gap-4"
                    >
                        <Image
                            src={sm.pathToIcon}
                            alt=""
                            width={24}
                            height={24}
                        />
                        <span>{sm.title}</span>
                    </div>
                ))}
            </div>

        </footer>
    )
}

export default Footer