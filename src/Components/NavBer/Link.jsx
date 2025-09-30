import React from 'react';

const Link = ({route}) => {
    return (
                
        <li className='p-1 hover:bg-gray-300'><a href={route.path}> {route.name} </a></li>
                
    );
};

export default Link;