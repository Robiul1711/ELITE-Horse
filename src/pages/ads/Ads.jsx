import { Title48 } from '@/components/common/Title';
import React from 'react';
import PricingSelector from './PricingSelector';

const Ads = () => {
    return (
       <div className='py-32'>
        <div className='w-1/2 mx-auto'>
          <Title48 className={'text-[64px] text-center'}>Advertising Packages for Your Listing</Title48>
        </div>
        <PricingSelector/>
       </div>
    );
};

export default Ads;