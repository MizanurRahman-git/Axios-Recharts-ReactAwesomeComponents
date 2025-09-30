import React from 'react';
import FeaturesCart from './FeaturesCart';

const PricingCart = ({priceing}) => {

    const {name , price , description , features} = priceing

    return (
        <div className='bg-blue-200 p-3 rounded-2xl flex flex-col'>
            <div>
                <h1 className='text-3xl font-semibold'>{name}</h1>
                <h2 className='text-2xl font-semibold'>{price}</h2>
            </div>
            <div className='bg-blue-300 rounded-2xl py-2 px-3 flex-1'>
                <p className='text-[16px] font-medium'>{description}</p>
                
                    {
                        features.map((feature , index) => <FeaturesCart key={index} feature={feature} />)
                    }
                
            </div>
            <button className="btn w-full rounded-xl bg-black text-white border-0 mt-3">Subscribe</button>
        </div>
    );
};

export default PricingCart;