import { motion } from "framer-motion";
import StarWrapper from "../hoc/SectionWrapper";
import { textVariant } from "../../src/utils";

const Products = () => {
    return (
        <section id="types"
            aria-labelledby="products-heading"
            className="flex min-h-screen w-full flex-col items-center px-4 text-center relative"
        >
            <motion.div variants={textVariant()}>
                <p className={`text-3xl text-center`}>
                    مراحل تقدم مشروعنا
                </p>
                <h2 className={`text-4xl font-bold text-center my-5`}>
                    خبراتنا
                </h2>
            </motion.div>
            <div className='absolute bottom-5 sm:bottom-10 flex justify-center items-center'>
                <a href='#about'>
                    <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex items-start justify-center p-2'>
                        <motion.div
                            animate={{
                                y: [0, 24, 0],

                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatType: "loop",
                            }}
                            className='w-3 h-3 rounded-full bg-secondary mb-1'
                        />
                    </div>
                </a>
            </div>

        </section>
    );
}
export default StarWrapper(Products);
