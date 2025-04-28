import React from 'react'
import { Title18, Title48 } from '../common/Title'
import Button from '../common/Button'

const ListHorse = () => {
  return (
    <div className=' bg-[#DFDFDF] py-10 lg:py-16'>
      <div className='flex flex-col gap-2 items-center justify-center'>
<Title48 className={`text-center ` }>List Your Horse with Elite Horse Market</Title48>
<Title18 className={`max-w-[668px] w-full text-center pb-4`}>The best place to advertise your competition horse. Elite Horse Market is dedicated to showjumping, dressage, and eventing horses. With advanced tools and filters, your listing reaches the right buyers. Our platform attracts quality enquiries for successful sales.</Title18>
<Button name={"Advertise Your Horse"} className={'bg-primary px-10'}/>
      </div>
    </div>
  )
}

export default ListHorse