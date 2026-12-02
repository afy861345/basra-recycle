import { motion } from "framer-motion";
import StarWrapper from "../hoc/SectionWrapper";
import { textVariant } from "../../src/utils";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { milestones } from "../../constants/index";
const MilestoneCard = ({ milestone }) => {
    return (
        <VerticalTimelineElement
            contentStyle={{
                background: "linear-gradient(#101010, #10241f, #111827)",
                border: "1px solid rgba(52, 211, 153, 0.2)",
                borderRadius: "1rem",
                boxShadow: "0 16px 40px rgba(0, 0, 0, 0.25)",
                color: "#fff",
            }}
            contentArrowStyle={{
                borderRight: "10px solid #10241f",
            }}
            date={milestone.date}
            dateClassName="!text-sm !font-medium !text-emerald-800"
            iconStyle={{
                background: milestone.bg,

            }}
            icon={
                <div className='flex justify-center items-center w-full h-full'>
                    <img
                        src={milestone.icon}
                        alt={milestone.company_name}
                        className='w-[60%] h-[60%] object-contain'
                    />
                </div>
            }
        >
            <div>
                <h3 className='text-white text-[24px] font-bold'>{milestone.title}</h3>
                <p
                    className='text-secondary text-[16px] font-semibold'
                    style={{ margin: 0 }}
                >
                    {milestone.company_name}
                </p>
            </div>

            <ul className='mt-5 list-disc ml-5 space-y-2'>
                {milestone.points.map((point, index) => (
                    <li
                        key={`milestone-point-${index}`}
                        className='text-white-100 text-[14px] pl-1 tracking-wider'
                    >
                        {point}
                    </li>
                ))}
            </ul>
        </VerticalTimelineElement>
    );
};

const Products = () => {
    return (
        <section
            id="types"
            aria-labelledby="products-heading"
            className="relative flex min-h-screen w-full flex-col items-center px-4 py-16 text-center sm:px-6"
        >
            <motion.div variants={textVariant()} animate="show" className="mb-4">
                <p className="text-sm font-semibold tracking-[0.2em] text-emerald-300">
                    مراحل تقدم مشروعنا
                </p>
                <h2
                    id="products-heading"
                    className="mt-3 text-3xl font-bold sm:text-4xl"
                >
                    خبراتنا
                </h2>
            </motion.div>
            <VerticalTimeline lineColor="rgba(52, 211, 153, 0.45)">
                {milestones.map((milestone, index) => (
                    <MilestoneCard key={`milestone-${index}`} milestone={milestone} />
                ))}
            </VerticalTimeline>
            <div className="mt-4 flex justify-center">
                <a
                    href="#about"
                    aria-label="انتقل إلى قسم رؤيتنا"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 transition-colors hover:bg-emerald-400/10"
                >
                    <div className="flex h-8 w-8 items-start justify-center overflow-hidden">
                        <motion.div
                            animate={{ y: [0, 14, 0] }}
                            transition={{
                                duration: 1.4,
                                repeat: Infinity,
                                repeatType: "loop",
                            }}
                            className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-300"
                        />
                    </div>
                </a>
            </div>

        </section>
    );
}
export default StarWrapper(Products);
