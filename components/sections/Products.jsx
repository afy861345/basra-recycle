import { motion } from "framer-motion";
import StarWrapper from "../hoc/SectionWrapper";
const Products = () => {
    return (
        <section id="types"
            aria-labelledby="products-heading"
            className="flex h-screen min-h-[16rem] w-full flex-col items-center justify-center px-4 text-center relative"
        >
            <h2 id="products-heading" className="text-3xl font-bold text-slate-900 sm:text-4xl">
                Products
            </h2>
            <div className='absolute bottom-32 sm:bottom-40 flex justify-center items-center'>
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
