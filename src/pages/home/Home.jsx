import Banner from "@/components/home/Banner";
import Featured from "@/components/home/Featured";
import HorseMarquee from "@/components/home/HorseMarquee";
import ListHorse from "@/components/home/ListHorse";
import Service from "@/components/home/Service";
import BannerImage from "@/assets/images/Banner1.png";
import BannerImage2 from "@/assets/images/banner2.png";
import BannerImage3 from "@/assets/images/p1.png";
import BannerImage4 from "@/assets/images/p2.jpg";
import { useLocation } from "react-router-dom";


const Home = () => {
  const horseData =[BannerImage,BannerImage2]
  const horseData2 =[BannerImage3,BannerImage4]
  const {pathname} =useLocation()

  const bannerText =["Find Your Future Star in Showjumping, Dressage, or Eventing.","Elite Horse Market — the marketplace dedicated to competition horses."]
  return (
    <div className="flex flex-col ">
      <Banner items={ pathname ==="/" ? horseData:horseData2} bannerText={bannerText} />
      <Service />
      <Featured />
      <ListHorse />
      <HorseMarquee />
    </div>
  );
};

export default Home;
