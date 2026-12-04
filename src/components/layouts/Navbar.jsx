import React, { useState } from 'react'
import Container from '../common/Container'
import logo from '../../assets/images/logo.png';
import Images from '../ui/Images';
import { Link, useLocation } from 'react-router-dom';
import { menudata } from '../../dummyData/menuData';
import { HiBars3CenterLeft } from 'react-icons/hi2';
import { FaCaretDown, FaShoppingCart, FaUser } from 'react-icons/fa';
import Input from '../ui/Input';
import { IoIosSearch } from 'react-icons/io';


const Navbar = () => {

    const [searchValue, setSearchValue] = useState("")
    console.log(searchValue)

    const pathname = useLocation()
    
  return (
    <header>
        <Container className="py-8">
            <div className='flex items-center justify-between'>
                <Link to="/">
                    <Images src={logo}></Images>
                </Link>
                <ul className='flex items-center gap-10'>
                    {
                        menudata.map((item, index)=>(
                            <li key={index}>
                                <Link to={item.url} className={`font-normal capitalize text-sm ${item.url === pathname.pathname ? 'text-primary-700' : 'text-secondary' }`}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                </ul>
            </div>
        </Container>
            <div className='bg-[#F5F5F3] py-6.25 '>
                <Container>
                    <div className='grid grid-cols-[auto_660px_auto] justify-between items-center'>
                        <div className='flex gap-2 items-center'>
                            <HiBars3CenterLeft/>
                            <span>Shop by Category</span>
                        </div>
                        <div className='bg-white relative'>
                            <Input className='pl-5.25 py-4 w-full pr-20 ' type="search" placeholder="Search Product" value={searchValue} onChange={()=>setSearchValue(e.target.value)} />
                            <IoIosSearch className='absolute right-5 top-1/2 -translate-y-1/2 text-2xl'/>
                        </div>
                        <div className='flex gap-10 items-center'>
                            <div className='flex items-center gap-2 '>
                                <FaUser/>
                                <FaCaretDown/>
                            </div>
                            <FaShoppingCart/>
                        </div>
                    </div>
                </Container>
            </div>
    </header>
  )
}

export default Navbar