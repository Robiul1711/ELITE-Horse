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
    <div className='section-padding-x space-y-[110px]  pt-[50px] pb-[120px]'>
      <div className=' w-full flex justify-between gap-6'>
<div className='flex flex-col  w-[65%]'>
  <SwiperVideo/>
  <Description/>

</div>
<div className='flex flex-col  w-[35%]'>
  <RightDetails/>
</div>

      </div>
<div>
  <PedigreeChart/>
</div>
<div>
  <LocationSection/>
</div>
<div>
  <OtherAds/>
</div>
    </div>
  )
}

export default ProffesionalDetalPage