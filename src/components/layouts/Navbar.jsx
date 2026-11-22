import React from 'react'
import Container from '../common/Container'
import logo from '../../assets/images/logo.png';
import Images from '../ui/Images';
import { Link, useLocation } from 'react-router-dom';
import { menudata } from '../../dummyData/menuData';


const Navbar = () => {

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
                        ))
                    }
                </ul>
            </div>
        </Container>
    </header>
  )
}

export default Navbar