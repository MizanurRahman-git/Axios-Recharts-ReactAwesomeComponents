import React, { use } from 'react';
import PricingCart from '../PricingCart/PricingCart';

const PricingOption = ({pricingPromise}) => {
    const pricingData = use(pricingPromise)

    return (
        <div>
            <h1 className='text-4xl'>Get Our Membership</h1>
            <div className='grid md:grid-cols-3 gap-7 mt-8'>
                {
                    pricingData.map(priceing => <PricingCart key={priceing.id} priceing={priceing} />)
                }
            </div>
        </div>
    );
};

export default PricingOption;