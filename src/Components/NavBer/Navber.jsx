import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Blog", path: "/blog" },
  { id: 5, name: "Contact", path: "/contact" }
];


const Navber = () => {

    const [open, setOpen] = useState(false)


    const links = navLinks.map(route => <Link key={route.id} route={route}></Link>)

    return (

        <nav className='flex justify-between mx-8 my-4'>
            <span className='flex space-x-3' onClick={() => setOpen(!open)}>
                {
                    open ? <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu>
                }
                <ul className={`md:hidden bg-blue-200 absolute duration-800 ${open ? "top-13" : "-top-40"}`}>
                    {links}
                </ul>
                
                <h1>My Nav</h1>
            </span>
            <ul className='md:flex space-x-3 hidden'>
                {
                 links
                }
            </ul>
            <button>Sign In</button>
        </nav>
    );
};

export default Navber;