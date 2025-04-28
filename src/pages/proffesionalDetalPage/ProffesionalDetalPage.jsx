import HorseCard from '@/components/home/HorseCard'
import Description from '@/components/proffesionalDetails/Description'
import LocationSection from '@/components/proffesionalDetails/LocationSection'
import OtherAds from '@/components/proffesionalDetails/OtherAds'
import PedigreeChart from '@/components/proffesionalDetails/PedigreeChart'
import RightDetails from '@/components/proffesionalDetails/RightDetails'
import SwiperVideo from '@/components/proffesionalDetails/SwiperVideo'
import React from 'react'

const ProffesionalDetalPage = () => {
  return (
    <div className="section-padding-x space-y-16 xs:space-y-[80px] md:space-y-[110px] pt-[30px] xs:pt-[40px] md:pt-[50px] pb-[80px] xs:pb-[100px] md:pb-[120px]">
      
      {/* Main Top Section */}
      <div className="w-full flex flex-col md:flex-row justify-between gap-8 md:gap-6">
        
        {/* Left Side */}
        <div className="flex flex-col w-full md:w-[65%]">
          <SwiperVideo />
          <Description />
        </div>

        {/* Right Side */}
        <div className="flex flex-col w-full md:w-[35%]">
          <RightDetails />
        </div>

      </div>

      {/* Pedigree */}
      <div>
        <PedigreeChart />
      </div>

      {/* Location */}
      <div>
        <LocationSection />
      </div>

      {/* Other Ads */}
      <div>
        <OtherAds />
      </div>

    </div>
  )
}

export default ProffesionalDetalPage;
