import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../../src/utils";
import { services } from "../../constants";
import StarWrapper from "../hoc/SectionWrapper"
const ServiceCard = ({ index, title, icon }) => (
    <Tilt options={{
        max: 45,
        scale: 1,
        speed: 250,
    }} className='xs:w-[250px] w-full'>
        <motion.div
            variants={fadeIn("right", "spring", index * 0.5, 0.75)}
            initial='hidden' whileInView='show'

            className='w-full  p-[1px] rounded-[20px] shadow-card'
        >
            <div
                className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
            >
                <img
                    src={icon}
                    alt='web-development'
                    className='w-16 h-16 object-contain'
                />

                <h3 className='text-white text-[20px] font-bold text-center'>
                    {title}
                </h3>
            </div>
        </motion.div>
    </Tilt>
);
const Vision = () => {
    return (
        <section id="about"
            aria-labelledby="vision-heading"
            className="flex min-h-screen w-full flex-col gap-8px-4 py-8"
        >
            <motion.div
                variants={textVariant(0.5)}
                
                className="rounded-xl bg-amber-600 p-6 text-white shadow-lg mb-10"
            >

                <p className="text-xl font-semibold">Introduction</p>

                <motion.p
                    variants={fadeIn("right", "tween", 1, 0.75)}
                    className="mt-4 max-w-3xl text-[17px] leading-[30px] text-amber-50"
                >
                    I'm a skilled software developer with experience in TypeScript and
                    JavaScript, and expertise in frameworks like React, Node.js, and
                    Three.js. I'm a quick learner and collaborate closely with clients to
                    create efficient, scalable, and user-friendly solutions that solve
                    real-world problems. Let's work together to bring your ideas to life!
                </motion.p>

            </motion.div>
           <div className="mx-auto grid grid-cols-1 xs:gap-6 xs:grid-cols-1 sm:gap-6 sm:grid-cols-2 md:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
             {services.map((service, index) => (
                <ServiceCard key={service.title} index={index} title={service.title} icon={service.icon} />
            ))}
           </div>
        </section>
    );
}
export default StarWrapper(Vision, "about");
