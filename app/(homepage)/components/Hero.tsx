'use client';

import Image from "next/image";

const Hero = () => {

    return (
        <section className="relative bg-gray-600 h-137.25 w-full rounded-2xl overflow-hidden">
            <div className="absolute w-full h-full bg-black/20 flex py-4">
                <div className="place-self-center justify-self-center">
                    <p>Gələcəyin texnologiyasını daha yaxın edirik!</p>
                    <div>
                        Biz kimik?
                    </div>
                </div>

                <div className="self-end flex justify-between gap-2">
                    <Image
                        src="ui/pause.svg"
                        alt="Pause the video"
                        width={44}
                        height={44}
                    />

                    <Image
                        src='ui/unmute.svg'
                        alt="Mute the video"
                        width={44}
                        height={44}
                    />
                </div>
            </div>
            <video src="/final1.mp4" className="object-cover h-full" autoPlay muted loop></video>
        </section>
    )
}

export default Hero