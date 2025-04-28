import { Link } from "react-router-dom";
import Logo from "@/assets/images/logo.png";
import user from "@/assets/images/user.png";
import { Select } from "antd";
import { useForm } from "react-hook-form";
import BlackArrow from "@/components/common/icons/BlackArrow";

const { Option } = Select; // missing destructure for Option

const DashNavbar = () => {
  const { handleSubmit } = useForm();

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
    <header className="bg-primary w-full section-padding-x py-4 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0">
      {/* Top: Logo and User */}
      <div className="w-full flex justify-between items-center">
        <Link to="/">
          <img src={Logo} alt="ELITE" className="h-8 sm:h-10" />
        </Link>
        <Link to="#" className="flex items-center gap-2 md:hidden">
          <img src={user} alt="user" className="h-8 w-8 rounded-full object-cover" />
        </Link>
    
      </div>
      {/* Bottom: Form Section */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col xs:flex-row items-center gap-3 md:gap-6"
      >
        <div className="flex flex-row items-center w-full gap-3">
          {/* Select 1 */}
          <div className="w-full text-primary border border-[#BABABA] md:py-1 sm:px-4 rounded-lg bg-white">
            <Select
              showSearch
              placeholder="Horses for sale"
              optionFilterProp="children"
              className="w-full"
              filterOption={(input, option) =>
                option?.children?.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
            >
              {horses_for_sale?.map((city) => (
                <Option key={city.value} value={city.value}>
                  {city.label}
                </Option>
              ))}
            </Select>
          </div>

          {/* Select 2 */}
          <div className="w-full text-primary border border-[#BABABA] md:py-1 sm:px-4 rounded-lg bg-white">
            <Select
              showSearch
              placeholder="Discipline"
              optionFilterProp="children"
              className="w-full"
              filterOption={(input, option) =>
                option?.children?.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
            >
              {discipline?.map((city) => (
                <Option key={city.value} value={city.value}>
                  {city.label}
                </Option>
              ))}
            </Select>
          </div>
        </div>
   
        {/* Search Button */}
        <Link
          to="#"
          type="submit"
          className="lg:text-lg hover:bg-opacity-80 hover:shadow-lg px-4 text-sm lg:px-10 py-2 font-medium rounded-[100px] bg-white text-black transition-all duration-300 flex justify-center items-center gap-2"
        >
          <p>Search</p>
          <span className="transition-transform duration-300 group-hover:rotate-45">
            <BlackArrow />
          </span>
        </Link>
        <Link to="#" className="md:flex items-center gap-2 hidden w-16">
          <img src={user} alt="user" className="h-8 w-8 rounded-full object-cover" />
        </Link>
      </form>

    </header>
  );
};

export default DashNavbar;
