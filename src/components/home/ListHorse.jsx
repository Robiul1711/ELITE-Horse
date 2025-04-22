import React from 'react'
import { Title18, Title48 } from '../common/Title'
import Button from '../common/Button'

const ListHorse = () => {
  return (
    <div className=' bg-[#DFDFDF] py-16'>
      <div className='flex flex-col gap-2 items-center justify-center'>
<Title48>List Your Horse with Elite</Title48>
<Title18 className={`max-w-[668px] w-full text-center pb-4`}>Reach a wider audience and get your horse seen by serious buyers. With our featured advertising options, your listing will stand out to the right people—quickly and effectively. Don&apos;t miss out on the opportunity to showcase your horse at its best</Title18>
<Button name={"Get Started with Advertising"} className={'bg-primary px-10'}/>
      </div>
    </div>
  )
}

export default ListHorse