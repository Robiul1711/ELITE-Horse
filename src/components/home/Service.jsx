/* eslint-disable react/prop-types */
import image1 from '@/assets/images/service1.png'
import image2 from '@/assets/images/service2.png'
import { Car } from 'lucide-react'
import { Title30 } from '../common/Title'
import { MdArrowOutward } from "react-icons/md";
const data = [
  {
    id: 1,
    image: image1,
    title: 'For Elite Buyers',
    desc: `For those who demand the best. At Elite, we connect you with top-tier horses and trusted sellers. Whether you're looking for a competitive partner or your next champion, discover a curated selection of quality horses—quickly and easily.`
  },
  {
    id: 2,
    image: image2,
    title: 'For Elite Sellers',
    desc: `As an Elite seller, you understand quality. We make it simple for you to connect with discerning buyers looking for the best. List your horses with ease and let them shine in front of a global audience.`
  }
]


const Card = ({ content }) => {
  return (
    <div className="w-full border bg-white shadow rounded-3xl overflow-hidden flex flex-col">
      <img src={content?.image} alt="" className='rounded-t-3xl h-auto md:h-[300px] w-full object-cover' />
      <div className="p-6 flex-1">
        <Title30>{content?.title}</Title30>
        <div className="flex items-start justify-center gap-5">
          <p className='text-graish'>{content?.desc}</p>
          <div className="bg-black text-white p-5 rounded-full">
            <MdArrowOutward className='text-4xl' />
          </div>
        </div>
      </div>
    </div>
  )
}


const Service = () => {
  return (
    <>
    
      <div className='w-10/12 flex flex-col md:flex-row gap-5 mx-auto'>
        {
          data?.map(item => <Card key={item.id} content={item} />)
        }
      </div>
    </>
  )
}

export default Service