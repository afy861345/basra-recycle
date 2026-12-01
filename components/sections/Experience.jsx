import StartWrapper  from "../../components/hoc/SectionWrapper";
import { technologies } from "../../constants/index";
import BallCanvas from "../Ball";

const Tech = () => {
  return (
    <BallCanvas technologies={technologies} />
  );
};

export default StartWrapper(Tech, "");