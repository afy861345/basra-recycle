import StartWrapper from "../../components/hoc/SectionWrapper";
import { technologies } from "../../constants/index";
import BallCanvas from "../Ball";

const Tech = () => {
  return (
    <div classNmae="my-20">
      <BallCanvas technologies={technologies} />
    </div>
  );
};

export default StartWrapper(Tech, "");