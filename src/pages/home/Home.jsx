import Banner from "@/components/home/Banner";
import Featured from "@/components/home/Featured";
import HorseMarquee from "@/components/home/HorseMarquee";
import ListHorse from "@/components/home/ListHorse";
import Service from "@/components/home/Service";


const Home = () => {
  return (
    <div className="flex flex-col gap-20">
      <Banner />
      <Service />
      <Featured />
      <ListHorse />
      <HorseMarquee />
    </div>
  );
};

export default Home;
