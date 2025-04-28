import React, { useState } from "react";
import { Title18, Title30, Title48 } from "../common/Title";
import Button from "../common/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { FeaturedData } from "../AllData";
import LocationIcon from "../common/icons/LocationIcon";
import ReactPaginate from "react-paginate";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import StarBlack from "../common/icons/StarBlack";
import { Link } from "react-router-dom";
import BlackHeart from "../common/icons/BlackHeart";
const SavedAds = () => {
      const [pageNumber, setPageNumber] = useState(0);
      const itemsPerPage = 4;
    const pagesVisited = pageNumber * itemsPerPage;
      const displayItems = FeaturedData.slice(
        pagesVisited,
        pagesVisited + itemsPerPage
      );
    
      const pageCount = Math.ceil(FeaturedData.length / itemsPerPage);
    
      const changePage = ({ selected }) => {
        setPageNumber(selected);
      };
    
  return (
    <div>
          <Title48 className={`mb-4 lg:mb-6`}>Saved ads</Title48>
    
          
      <div className="flex flex-col gap-5">
        {displayItems.map((item, index) => {
          const [localThumbsSwiper, setLocalThumbsSwiper] = useState(null);

          return (
            <div key={index} className="bg-[#DFDFDF] rounded-[24px] w-full p-4 md:p-8">
              <div className="flex flex-col xl:flex-row w-full gap-6">
                {/* Image Gallery Section */}
               
                  <div className="flex w-full flex-row-reverse gap-1">
                    {/* Thumbnail Swiper */}
                    <div className="  w-[20%]">
                      <Swiper
                        onSwiper={setLocalThumbsSwiper}
                        spaceBetween={10}
                        slidesPerView={3}
                        direction="vertical"
                        watchSlidesProgress
                        freeMode
                        className=" cursor-pointer lg:w-[110px] h-[320px]"
                        modules={[Thumbs]}
                      >
                        {item?.img?.map((image) => (
                          <SwiperSlide key={image.id}>
                            <img
                              src={image.img}
                              alt={`Thumbnail ${image.id}`}
                              className="w-full h-full object-cover rounded-tr-md  border hover:border-black"
                            />
                          </SwiperSlide>
                        ))}
                      </Swiper>
                      <div
                        className={`${
                          item.featured ? "bg-banner2" : "bg-[#EAEAEA]"
                        } p-1 max-h-[90px] w-full h-full flex items-center justify-center rounded-br-xl`}
                      >
                        {item.featured && (
                          <h1 className="text-[17px] flex font-medium">
                            <StarBlack /> Featured
                          </h1>
                        )}
                      </div>
                    </div>

                    {/* Main Swiper */}
                    <div className=" relative w-[80%]">
                      <Swiper
                        navigation={{
                          nextEl: `.swiper-button-next-${index}`,
                          prevEl: `.swiper-button-prev-${index}`,
                        }}
                        modules={[Navigation, Pagination, Thumbs]}
                        thumbs={{ swiper: localThumbsSwiper }}
                        pagination={{
                          clickable: true,
                          el: `.swiper-pagination-${index}`,
                        }}
                        loop={false}
                        className="w-full  h-[300px] sm:h-[400px] md:h-[320px] "
                      >
                        {item?.img?.map((image) => (
                          <SwiperSlide key={image.id}>
                            <img
                              src={image.img}
                              className="w-full h-full object-cover "
                              alt={`Horse ${image.id}`}
                            />
                          </SwiperSlide>
                        ))}
                        <div
                          className={`swiper-pagination-${index} !bottom-2`}
                        ></div>
                        <div
                          className={`swiper-button-next-${index} absolute top-1/2 right-0 z-10 cursor-pointer !text-black after:text-xl`}
                        ></div>
                        <div
                          className={`swiper-button-prev-${index} absolute top-1/2 left-0 z-10 cursor-pointer !text-black after:text-xl`}
                        ></div>
                      </Swiper>

                      <div
                        className={`${
                          item?.featured ? "bg-banner2" : "bg-[#EAEAEA]"
                        } p-3 lg:p-5 max-h-[90px] h-full flex flex-col rounded-bl-xl`}
                      >
                        <h1 className="lg:text-[23px] font-bold">
                          {item.price} USD
                        </h1>
                        <p className="text-[#4E4E4E]">Guide Price</p>
                      </div>
                    </div>
                  </div>
               

                {/* Details Section */}
                <div className="">
                  <div className="mt-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <LocationIcon />
                        <Title18>{item.location}</Title18>
                      </div>
                    </div>
                    <Title30>{item.name}</Title30>
                    <Title18 className="flex flex-wrap items-center gap-1.5">
                      <span>{item.category}</span>,<span>{item.age}</span>,
                      <span>{item.height}</span>,<span>{item.color}</span>
                    </Title18>
                    <p className="text-secondary">{item.description}</p>
                    <div className="flex items-center justify-between w-full">
                      <Link to='/proffesional-details' className="bg-black text-white px-5 lg:px-20 py-2 rounded-full">
                        View Details
                      </Link>
                      <button className="flex gap-1 text-black bg-[#F5F5F5] justify-center items-center px-3.5 lg:py-1.5 font-medium rounded-full">
                        <BlackHeart />
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          );
        })}
      </div>
            {/* Pagination */}
            <div className="flex mt-10">
        <ReactPaginate
          breakLabel="..."
          nextLabel={<ChevronsRight className="size-5" />}
          previousLabel={<ChevronsLeft className="size-5" />}
          pageCount={pageCount}
          pageRangeDisplayed={3}
          marginPagesDisplayed={1}
          onPageChange={changePage}
          containerClassName="flex items-center gap-1 md:gap-3"
          previousClassName="md:px-3 px- py-2 text-sm font-medium text-gray-700 bg-white border border-black rounded-md cursor-pointer xxs:block hidden"
          nextClassName="md:px-3 px- py-2 text-sm font-medium text-gray-700 bg-white border border-black rounded-md cursor-pointer xxs:block hidden"
          activeLinkClassName="font-[700] bg-black rounded-lg text-white border-none"
          disabledClassName="bg-none cursor-not-allowed"
          breakClassName="md:px-4 px-2 py-2 text-sm font-medium text-gray-700"
          pageLinkClassName=" w-[42px] h-[42px] border-[1px] border-primary flex justify-center items-center text-primary rounded-lg"
        />
      </div>
        </div>
  )
}

export default SavedAds