
import { Link} from "react-router-dom";
import Logo from "@/assets/images/logo.png";
import user from "@/assets/images/user.png";
import { Select } from "antd";
import Arrow from "@/components/common/icons/Arrow";
import { useForm } from "react-hook-form";
import BlackArrow from "@/components/common/icons/BlackArrow";


const DashNavbar = () => {
      const { handleSubmit, setValue } = useForm();
    
      const horses_for_sale = [
        { value: "arabian", label: "Arabian" },
        { value: "thoroughbred", label: "Thoroughbred" },
        { value: "quarter-horse", label: "Quarter Horse" },
        { value: "appaloosa", label: "Appaloosa" },
        { value: "mustang", label: "Mustang" },
        { value: "friesian", label: "Friesian" },
        { value: "andalusian", label: "Andalusian" },
        { value: "akhal-teke", label: "Akhal-Teke" },
        { value: "morgan", label: "Morgan" },
        { value: "paint-horse", label: "Paint Horse" },
      ];
    
      const discipline = [
        { value: "dressage", label: "Dressage" },
        { value: "show-jumping", label: "Show Jumping" },
        { value: "eventing", label: "Eventing" },
        { value: "endurance", label: "Endurance" },
        { value: "western-pleasure", label: "Western Pleasure" },
        { value: "reining", label: "Reining" },
        { value: "barrel-racing", label: "Barrel Racing" },
        { value: "polo", label: "Polo" },
        { value: "vaulting", label: "Vaulting" },
        { value: "trail-riding", label: "Trail Riding" },
        { value: "hunter", label: "Hunter" },
        { value: "racing", label: "Racing" },
        { value: "driving", label: "Driving" },
        { value: "cross-country", label: "Cross Country" },
      ];
    
      const onSubmit = (data) => {
        console.log(data);
      };
    
  return (
    <header
      className={`bg-primary w-full px-[140px] py-4 flex items-center justify-between `}>
      <Link to="/">
        <img src={Logo} alt="ELITE" />
      </Link>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex  gap-4 lg:gap-6"
      >
        <div className=" flex sm:flex-row flex-col items-center gap-2 w-full">
          <div className="w-full !text-primary border-[1px] border-[#BABABA]  p-1  rounded-lg bg-white">
            <Select
              showSearch
              placeholder="Horses for sale"
              optionFilterProp="children"
              // onChange={handleCityChange}
              filterOption={(input, option) =>
                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
              className="w-full !border-none !text-black !ring-0  custom-select-placeholder  custom-white-select"
            >
              {horses_for_sale?.map((city) => (
                <Option key={city.value} value={city.value}>
                  {city.label}
                </Option>
              ))}
            </Select>
          </div>
          <div className="w-full !text-primary border-[1px] border-[#BABABA] p-1  rounded-lg bg-white custom-white-select">
            <Select
              showSearch
              placeholder="Discipline"
              optionFilterProp="children"
              // onChange={handleCityChange}
              filterOption={(input, option) =>
                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
              className="w-full !border-none !text-black !ring-0  custom-select-placeholder "
            >
              {discipline.map((city) => (
                <Option key={city.value} value={city.value}>
                  {city.label}
                </Option>
              ))}
            </Select>
          </div>
        </div>

        <Link
        //   to="/elite-horse/search-results"
          type="submit"
          className=" sm:text-lg hover:bg-opacity-80 hover:shadow-lg px-14 py-1 font-normal w-full rounded-[100px] bg-white text-black transition-all duration-300 flex justify-center items-center gap-2 text-customWhite group"
        >
          <p>Search</p>
          <span className="transition-transform duration-300 group-hover:rotate-45">
            <BlackArrow />
          </span>
        </Link>
      </form>
      <Link to="#" className="flex items-center gap-2">
        <img src={user} alt="" />
      </Link>
    </header>
  );
};

export default DashNavbar;
