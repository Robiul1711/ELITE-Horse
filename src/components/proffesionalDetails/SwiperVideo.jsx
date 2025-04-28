import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/pagination';
import profileDetails from '@/assets/images/profileDetails.png';
import PlayWhiteIcon from '../common/icons/PlayWhiteIcon';
import YouTube from 'react-youtube'; // or use iframe directly

const SwiperVideo = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Replace with your actual YouTube video IDs
  const videoIds = ['gT4_Gf1MSRc', 'ghQ4zfImvjM', 'gT4_Gf1MSRc', 'gT4_Gf1MSRc'];

  const handlePlayClick = (index) => {
    setPlayingVideo(playingVideo === index ? null : index);
  };

  const onPlayerReady = (event) => {
    // You can access the player instance here if needed
    event.target.playVideo();
  };

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      modestbranding: 1,
      rel: 0,
    },
  };

  return (
    <div className="flex flex-col lg:flex-col-reverse gap-1">
      {/* Thumbnail Swiper */}
      <div className="w-full h-[150px]">
        <Swiper
          onSwiper={setThumbsSwiper}
          spaceBetween={10}
          slidesPerView={4}
          direction="horizontal"
          watchSlidesProgress
          freeMode
          className="h-full w-full cursor-pointer"
          modules={[Thumbs]}
        >
          {[1, 2, 3, 4].map((item, index) => (
            <SwiperSlide key={item} className='relative'>
              <img
                src={profileDetails}
                alt={`Thumbnail ${item}`}
                className="w-full h-full object-cover rounded-tr-md border hover:border-black"
              />
              <div 
                className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer'
                onClick={() => handlePlayClick(index)}
              >
                <PlayWhiteIcon />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Main Swiper */}
      <div className="w-full relative">
        <Swiper
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          modules={[ Thumbs]}
          thumbs={{ swiper: thumbsSwiper }}
          pagination={{
            clickable: true,
            el: '.swiper-pagination',
          }}
          loop={false}
          className="w-full xmd:h-[600px]"
          onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
        >
          {[1, 2, 3, 4].map((item, index) => (
            <SwiperSlide key={item} className='relative'>
              {playingVideo === index ? (
                <div className="w-full h-full">
                  <YouTube
                    videoId={videoIds[index]}
                    opts={opts}
                    onReady={onPlayerReady}
                    className="w-full h-full"
                  />
                </div>
              ) : (
                <>
                  <img
                    src={profileDetails}
                    className="w-full h-full object-cover"
                    alt={`Horse ${item}`}
                  />
                  <div 
                    className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer'
                    onClick={() => handlePlayClick(index)}
                  >
                    <PlayWhiteIcon />
                  </div>
                </>
              )}
            </SwiperSlide>
          ))}
          
          {/* <div className="swiper-pagination !bottom-2"></div>
          <div className="swiper-button-next absolute top-1/2 right-0 z-10 cursor-pointer !text-black after:text-xl"></div>
          <div className="swiper-button-prev absolute top-1/2 left-0 z-10 cursor-pointer !text-black after:text-xl"></div> */}
        </Swiper>
      </div>
    </div>
  );
};

export default SwiperVideo;