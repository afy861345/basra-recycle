import React from "react";
import StartWrapper  from "../../components/hoc/SectionWrapper";
import { technologies } from "../../constants/index";
import BallCanvas from "../Ball";

const Tech = () => {
  return (
    <div className='flex flex-row flex-wrap justify-center gap-10'>
      {technologies.map((technology) => (
        <div className='w-60 h-60' key={technology.name}>
          <BallCanvas icon={technology.icon} />
        </div>
      ))}
    </div>
  );
};

export default StartWrapper(Tech, "");