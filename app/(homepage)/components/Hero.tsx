'use client';

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const iconsPath = '/assets/icons/'

const Hero = () => {

    const [isMuted, setIsMuted] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if(!videoRef.current) return;

        if(isPaused) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
    }, [isPaused]);

    useEffect(() => {
        if(!videoRef.current) return;

        videoRef.current.muted = isMuted;
    }, [isMuted]);

    return (
        <section className="relative bg-gray-600 h-137.25 w-full rounded-2xl overflow-hidden">
            <div className="absolute w-full h-full bg-linear-to-b from-black/0 to-black flex justify-center items-center py-4">
                <div className="text-center space-y-8">
                    <h2 className="text-[30px] font-semibold leading-12">Gələcəyin texnologiyasını daha yaxın edirik!</h2>
                    <button className="bg-[#EEEEEE]/28 text-white rounded-2xl px-6 py-4 font-semibold">
                        Biz kimik?
                    </button>
                </div>

                <div className="absolute bottom-5 right-5 flex justify-between gap-2">
                    <Image
                        src={isPaused ? iconsPath.concat("play.svg") : iconsPath.concat("pause.svg")}
                        alt="Pause the video"
                        width={42}
                        height={42}
                        onClick={() => setIsPaused(prevState => !prevState)}
                    />

                    <Image
                        src={isMuted ? iconsPath.concat("unmute.svg") : iconsPath.concat("mute.svg")}
                        alt="Mute the video"
                        width={42}
                        height={42}
                        onClick={() => setIsMuted(prevState => !prevState)}
                    />
                </div>
            </div>
            <video
                ref={videoRef}
                src="/assets/videos/Home/final1.mp4"
                className="object-cover h-full"
                autoPlay={isPaused}
                muted={isMuted}
                loop
            />
        </section>
    )
}

export default Hero