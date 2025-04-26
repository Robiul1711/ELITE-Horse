import React from 'react'
import { Title24 } from '../common/Title'

const Description = () => {
  return (
    <div className='mt-[100px] space-y-6'>
        <Title24>Descriptions</Title24>
        <div className=" mx-auto space-y-6">
      <div className="space-y-2">
        <ul className="list-disc list-inside text-gray-700 font-medium">
          <li>Winner of national young horse class</li>
          <li>70+% at first outing</li>
          <li>Awarded first premium as a foal</li>
        </ul>
      </div>

      <div className="text-gray-600 space-y-4">
        <p className="text-sm font-semibold text-gray-500 uppercase">
          Available on online horse auction at www.MagicHorseAuction.com
        </p>
        <p className="italic text-sm text-gray-500">
          *Final price will be determined on auction site*
        </p>

        <div className="space-y-1">
          <p className="font-semibold">Consignor Contact Info:</p>
          <p>Bar B Equine – Breanna Birks – 573-426-6558</p>
        </div>

        <p><strong>Location:</strong> Atlanta, MO</p>

        <h2 className="text-2xl font-bold text-gray-800">Charming Bay Mare for Sale: Trail-Ready and Adventure-Loving</h2>

        <p>
          Meet Mocha, your next equine partner, a delightful 10-year-old bay quarter pony/Tennessee walking horse cross mare,
          standing at 13.1 hands high. This gentle soul is a trail boss at heart, always eager to tackle obstacles and explore
          new places. Her spirited nature makes her perfect for those who love a challenge and seek adventure on every ride.
        </p>

        <p>
          While she's ideal for a seasoned rider due to her naturally faster walking pace, this mare is controllable and easy to ride.
          You can drop the reins and enjoy the ride, knowing she has the trail memorized like the back of her hoof. She's 100% dog
          and traffic safe, having been town-ridden and confidently crossing highways and bridges without a spook.
        </p>

        <p>
          This versatile mare has carried flags in parades and participated in pleasure flag drills in the arena. She has also been
          ridden occasionally on the barrel pattern and entered every speed event at play days. Her experience extends to
          weekend-long trail rides, proving to be a reliable companion who never quits. Her show background includes being ridden
          by a 13-year-old boy and a 15-year-old girl in 4H gaited ranch horse and gaited pleasure horse classes.
          Despite being gaited, she can canter or lope when asked.
        </p>

        <p>
          If you're looking for a horse that combines gentle disposition with a love for adventure, this is the perfect match for
          you. Don't miss the opportunity to make her a part of your equine family!
        </p>

        <hr className="border-t border-gray-200 my-6" />

        {/* Duplicate auction info */}
        <p className="text-sm font-semibold text-gray-500 uppercase">
          Available on online horse auction at www.MagicHorseAuction.com
        </p>
        <p className="italic text-sm text-gray-500">
          *Final price will be determined on auction site*
        </p>

        <div className="space-y-1">
          <p className="font-semibold">Consignor Contact Info:</p>
          <p>Bar B Equine – Breanna Birks – 573-426-6558</p>
        </div>

        <p><strong>Location:</strong> Atlanta, MO</p>

        <h2 className="text-2xl font-bold text-gray-800">Charming Bay Mare for Sale: Trail-Ready and Adventure-Loving</h2>

        {/* Repeating content - could be removed if not needed */}
      </div>
    </div>
    </div>
  )
}

export default Description