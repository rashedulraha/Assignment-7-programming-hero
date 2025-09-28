import BgImg from "../../assets/vector1.png";
import Container from "../Container";

const ProgressAndResolvedCard = ({
  customerDataUsingState,
  resolvedCardSection,
}) => {
  return (
    <>
      <Container>
        <div className="flex flex-col md:flex-row  items-center gap-3 md:gap-6 ">
          <div className="relative p-10 rounded-md bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  flex items-center justify-center flex-col w-full space-y-3 overflow-hidden">
            <div className="absolute top-0 left-0 h-auto  ">
              <img src={BgImg} alt="main-bg-img" />
            </div>
            <p className="text-lg md:text-2xl lg:text-3xl">In-Progress</p>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold">
              {customerDataUsingState.length}
            </h2>
            <div className="absolute top-0 right-0 h-auto rotate-y-180">
              <img src={BgImg} alt="main-bg-img" />
            </div>
          </div>
          <div className="relative p-10 rounded-md bg-gradient-to-r from-[#54CF68] to-[#00827A]  flex items-center justify-center flex-col w-full space-y-3 overflow-hidden">
            <div className="absolute top-0 left-0 h-auto  ">
              <img className="w-full h-full" src={BgImg} alt="main-bg-img" />
            </div>
            <p className="text-lg md:text-2xl lg:text-3xl">Resolved</p>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold">
              {resolvedCardSection.length}
            </h2>
            <div className="absolute top-0 right-0 h-auto rotate-y-180">
              <img className="w-full h-full" src={BgImg} alt="main-bg-img" />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
};

export default ProgressAndResolvedCard;
