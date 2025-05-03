import React, { useState } from "react";
import { Title18, Title30, Title48 } from "../common/Title";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Pagination, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { FeaturedData } from "../AllData";
import LocationIcon from "../common/icons/LocationIcon";
import ReactPaginate from "react-paginate";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import BlackHeart from "../common/icons/BlackHeart";
import StarBlack from "../common/icons/StarBlack";
import { Link } from "react-router-dom";
import SaveSearch from "./SaveSearch";
import CameraIcon from "../common/icons/CameraIcon";
import GalleryIcon from "../common/icons/GalleryIcon";

const HorseCardSection = () => {
  const [pageNumber, setPageNumber] = useState(0);
  const itemsPerPage = 4;
  const pagesVisited = pageNumber * itemsPerPage;
  const pageCount = Math.ceil(FeaturedData.length / itemsPerPage);

  const changePage = ({ selected }) => {
    setPageNumber(selected);
  };

  return (
    <div className="container mx-auto xlg:px-4 py-4 lg:py-8 max-w-screen-2xl">
      <Title48 className="lg:mb-4 text-3xl md:text-4xl lg:text-5xl">Search Result</Title48>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <Title18 className="text-base md:text-lg">
          Showing {pagesVisited + 1}-{Math.min(pagesVisited + itemsPerPage, FeaturedData.length)} of {FeaturedData.length} results
        </Title18>
        <SaveSearch />
      </div>

      <div className="flex flex-col gap-5">
        {FeaturedData.slice(pagesVisited, pagesVisited + itemsPerPage).map((item, index) => {
          const [currentSlide, setCurrentSlide] = useState(1);
          const [totalSlides, setTotalSlides] = useState(0);
          const [localThumbsSwiper, setLocalThumbsSwiper] = useState(null);

          return (
            <div key={index} className="bg-[#DFDFDF] rounded-3xl p-4 md:p-6 lg:p-8">
              <div className="flex flex-col xl:flex-row w-full gap-6">
                {/* Image Gallery Section */}
                <div className="w-full xl:w-[55%]">
                  <div className="flex flex-col-reverse lg:flex-row-reverse gap-1">
                    {/* Thumbnail Swiper */}
                    <div className="w-full lg:w-[20%]  ">
                      <Swiper
                        onSwiper={setLocalThumbsSwiper}
                        loop={true}
                        spaceBetween={10}
                        slidesPerView={3}
                        freeMode={true}
                        watchSlidesProgress={true}
                        className="h-full cursor-pointer lg:h-[320px]"
                        modules={[FreeMode, Navigation, Thumbs]}
                        breakpoints={{
                          768: { direction: "horizontal", slidesPerView: 3 },
                          1024: { direction: "vertical", slidesPerView: 3 },
                        }}
                      >
                        {item?.img?.map((image) => (
                          <SwiperSlide key={image.id}>
                            <img
                              src={image.img}
                              alt={`Thumbnail ${image.id}`}
                              className="w-full h-full object-cover rounded-tr-md border hover:border-black"
                            />
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>

                    {/* Main Swiper */}
                    <div className="w-full lg:w-[80%]  relative">
                      <Swiper
                        thumbs={{ swiper: localThumbsSwiper }}
                        modules={[FreeMode, Navigation, Thumbs, Pagination]}
                        navigation={{
                          nextEl: `.swiper-button-next-${index}`,
                          prevEl: `.swiper-button-prev-${index}`,
                        }}
                        pagination={{
                          el: `.swiper-pagination-${index}`,
                          clickable: true,
                        }}
                        loop={false}
                        className="w-full   lg:h-[320px]"
                        onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex + 1)}
                        onInit={(swiper) => {
                          setCurrentSlide(1);
                          setTotalSlides(swiper.slides.length);
                        }}
                      >
                        {item?.img?.map((image) => (
                          <SwiperSlide key={image.id}>
                            <img
                              src={image.img}
                              className="w-full h-full object-cover"
                              alt={`Horse ${image.id}`}
                            />
                          </SwiperSlide>
                        ))}
                        <div className={`swiper-pagination swiper-pagination-${index} !bottom-2`}></div>
                      </Swiper>

                      {/* Dynamic Image Counter */}
                      <div className="px-2 py-1 bg-black z-50 absolute flex top-0 left-0">
                        <CameraIcon />
                        <span className="mx-2 w-px bg-white h-auto"></span>
                        <div className="flex items-center gap-2">
                          <GalleryIcon />
                          <p className="text-white">
                            {currentSlide}/{item?.img?.length}
                          </p>
                        </div>
                      </div>

                      {/* Navigation Buttons */}
                      <div className={`swiper-button-next swiper-button-next-${index} !w-10 !h-10 !right-2 after:!text-xl after:!text-white`}></div>
                      <div className={`swiper-button-prev swiper-button-prev-${index} !w-10 !h-10 !left-2 after:!text-xl after:!text-white`}></div>
                    </div>
                  </div>

                  <div className={`${item?.featured ? "bg-banner2" : "bg-[#EAEAEA]"} p-4 md:p-5 max-h-[90px] flex flex-col rounded-b-xl`}>
                    <div className="flex justify-between items-center">
                      <div>
                        <h1 className="text-xl md:text-2xl font-bold">{item.price}</h1>
                        <p className="text-[#4E4E4E] text-sm md:text-base">Guide Price</p>
                      </div>
                      <div className="flex-wrap sm:flex items-center gap-10">
                        <div>
                          <p className="md:text-lg font-semibold">Advert Id - 2258</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <StarBlack />
                          <span className="md:text-lg font-semibold">Featured</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="w-full xl:w-[45%] min-w-0">
                  <div className="mt-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <LocationIcon />
                        <Title18 className="truncate">{item.location}</Title18>
                      </div>
                    </div>
                    <Title30 className="text-xl md:text-2xl lg:text-3xl">{item.name}</Title30>
                    <Title18 className="flex flex-wrap items-center gap-1.5 text-base md:text-lg">
                      <span className="truncate">{item.category}</span>,
                      <span className="truncate">{item.age}</span>,
                      <span className="truncate">{item.height}</span>,
                      <span className="truncate">{item.color}</span>
                    </Title18>
                    <p className="text-secondary text-sm md:text-base line-clamp-3">{item.description}</p>
                    <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3 mt-4">
                      <Link
                        to="/proffesional-details"
                        className="bg-black text-white px-6 sm:px-8 md:px-12 py-2 rounded-full text-sm md:text-base w-full sm:w-auto text-center"
                      >
                        View Details
                      </Link>
                      <button className="flex gap-1 text-black bg-[#F5F5F5] justify-center items-center px-4 py-2 font-medium rounded-full text-sm md:text-base w-full sm:w-auto">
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
      <div className="flex mt-10 justify-center">
      <ReactPaginate
          breakLabel="..."
          nextLabel={<ChevronsRight className="w-5 h-5" />}
          previousLabel={<ChevronsLeft className="w-5 h-5" />}
          pageCount={5}
          pageRangeDisplayed={3}
          marginPagesDisplayed={2}
          //   onPageChange={(event) => setPage(event.selected + 1)}
          containerClassName="flex items-center md:gap-3 gap-1 flex-wrap"
          previousClassName="md:px-4 px-2 py-2 text-sm font-medium text-gray-700 bg-white rounded-md cursor-pointer xxs:block hidden"
          nextClassName="md:px-4 px-2 py-2 text-sm font-medium text-gray-700 bg-white rounded-md cursor-pointer xxs:block hidden"
          //   activeClassName="font-[700] bg-secondary rounded-lg !text-white"
          activeLinkClassName="font-[700] bg-secondary rounded-lg text-white border-none"
          disabledClassName="bg-none cursor-not-allowed"
          breakClassName="md:px-4 px-2 py-2 text-sm font-medium text-gray-700"
          pageLinkClassName=" w-[42px] h-[42px] border-[1px] border-primary flex justify-center items-center text-primary rounded-lg"
          //   forcePage={page - 1}
        />
      </div>
     
    </div>
  );
};

export default HorseCardSection;