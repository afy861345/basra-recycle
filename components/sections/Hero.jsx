import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { heroVideo, smallHeroVideo } from '../../src/utils';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [videoSrc, setVideoSrc] = useState(window.innerWidth < 760 ? smallHeroVideo : heroVideo)

  const handleVideoSrcSet = () => {
    if(window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo)
    } else {
      setVideoSrc(heroVideo)
    }
  }

  useEffect(() => {
    window.addEventListener('resize', handleVideoSrcSet);

    return () => {
      window.removeEventListener('resize', handleVideoSrcSet)
    }
  }, [])
  useGSAP(() => {
    gsap.to("#hero", { opacity: 1, delay: 2 });
    gsap.to("#cta", { opacity: 1, y: -20, delay: 2 });
  }, []);

  return (
    <section
      id="home"
      dir="rtl"
      className="relative h-[90dvh] md:h-[80dvh] min-h-[20rem] w-full overflow-hidden bg-black"
    >
      {/* Full-bleed video across all screen sizes */}
      <video
        key={videoSrc}
        className="pointer-events-none absolute inset-0 h-[80%] w-full object-contain"
        autoPlay
        muted
       
        playsInline
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* Dark overlay for text contrast */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Centered Arabic Title & CTA */}
      <div className="relative z-10 flex h-full flex-col items-center justify-between md:justify-center gap-4 px-4 text-center">
        <p id="hero" className="hero-title opacity-0">
          البيئة المستدامة
        </p>

        <div
          id="cta"
          className="flex translate-y-20 flex-col items-center gap-2 opacity-0 pb-40 md:pb-36"
        >
          <a href="#about" className="btn">
            رؤيتنا
          </a>
          <p className="text-xl font-normal text-white">
            نعمل بكل طاقاتنا لخدمة البصرة
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
