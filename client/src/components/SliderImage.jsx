import Wrapper from "../assets/wrapper/SliderImage";
import SimpleImageSlider from "react-simple-image-slider";

import img1 from "../assets/images/slider-image/img1.png";
import img2 from "../assets/images/slider-image/img2.png";
import img3 from "../assets/images/slider-image/img3.png";
import img4 from "../assets/images/slider-image/img4.png";
import img5 from "../assets/images/slider-image/img5.png";
import img6 from "../assets/images/slider-image/img6.png";

const images = [
  { url: img1 },
  { url: img2 },
  { url: img3 },
  { url: img4 },
  { url: img5 },
  { url: img6 },
];

const SliderImage = () => {
  return (
    <Wrapper>
      <div className="image-slider-section">
        <div className="slider-container">
          <SimpleImageSlider
            width={1200}
            height={336}
            images={images}
            showBullets={false}
            showNavs={true}
            autoPlay={true}
            loop={true}
            slideDuration={0.7}
            navSize={30}
          />
        </div>
      </div>
    </Wrapper>
  );
};

export default SliderImage;
