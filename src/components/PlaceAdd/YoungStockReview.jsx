import React from 'react'

const YoungStockReview = () => {
  return (
    <div className=" flex flex-col gap-6 mt-8">
      <BasicInformation />
      <BusinessInformation />
      <HorseDetails />
      <MediaUpload />
      <Higlights />
      <Descriptions />
      <Pedigree />
    </div>
  )
}

export default YoungStockReview