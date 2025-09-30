import { Vote } from 'lucide-react';
import React from 'react';

const FeaturesCart = ({feature}) => {
    return (
        <p  className='text-[16px] font-medium mt-2 gap-1 flex'> <Vote/> {feature}</p>
    );
};

export default FeaturesCart;