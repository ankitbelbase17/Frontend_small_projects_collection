import { shoe8 } from "../assets/images";
import { Button } from "../components/Button";

const SuperQuality = () => {
  return (
    <section
      id="about-us"
      className="flex justify-between items-center max-lg:flex-col gap-10 w-full max-container"
    >
      <div className=" flex flex-col flex-1">
        <h2 className="mt-10 font-palanquin capitalize text-4xl  font-bold lg:max-w-lg">
          <span className="xl:bg-white xl:whitespace-nowrap relative z-10 pr-5">
            We Provide You
          </span>
          <span className="text-coral-red ">Super</span>
          <span className="text-coral-red ">Quality</span> Shoes
        </h2>
        <p className="mt-4 lg:max-w-lg info-text">
          Ensuring Premium Comfort and style, our meticulously crafted footwear
          is designed to elevate your experience , providing you with unmatched
          quality , innovation ,and a touch of elegance.
        </p>
        <p className="mt-6 lg:max-w-lg info-text">
          Try us once and you will know the true royalty.
        </p>
        <div className="mt-11">
          <Button label="view details" />
        </div>
      </div>

      <div className="flex flex-1 justify-center items-center ">
        <img src={shoe8} alt="shoe8" width={570} height={522} className="object-contain"/>
      </div>
    </section>
  );
};

export default SuperQuality;
