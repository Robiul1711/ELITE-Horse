import Banner from "@/components/home/Banner";
import Featured from "@/components/home/Featured";
import HorseMarquee from "@/components/home/HorseMarquee";
import ListHorse from "@/components/home/ListHorse";
import Service from "@/components/home/Service";
import BannerImage from "@/assets/images/Banner1.png";
import BannerImage2 from "@/assets/images/banner2.png";


const Home = () => {
  const horseData =[BannerImage,BannerImage2]
  const bannerText =["Connecting Passionate Riders with Perfect Horses","Discover, connect, and buy the perfect horse. Whether you're a seasoned rider or just starting out, Elite is here to help."]
  return (
    <div className="flex flex-col ">
      <Banner items={horseData} bannerText={bannerText} />
      {/* <Service />
      <Featured />
      <ListHorse />
      <HorseMarquee /> */}
    </div>
  );
};

export default Home;
