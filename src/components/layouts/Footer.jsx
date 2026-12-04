import React from 'react'
import Container from '../common/Container'
import { categoryData, footerNavData, menudata } from '../../dummyData/menuData'
import { Link } from 'react-router-dom'
import logo from '../../assets/images/logo.png'
import Images from '../ui/Images'
import { FaFacebook } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-[#F5F5F3] pt-13.75 pb-13'>
      <Container>
        <div className='grid grid-cols-[210px_210px_210px_320px_auto] '>
          <div>
            <h3 className='font-bold text-black1 uppercase'>MENU</h3>
            <ul className='grid grid-cols-1 gap-1.5'>
              {
                menudata.map((item,index)=>(
                  <li key={index}>
                    <Link to={item.url} className='font-normal text-sm text-gray3 capitalize'>{item.label}</Link>
                  </li>
                ))
              }
            </ul>
          </div>
          <div>
            <h3 className='font-bold text-black1 uppercase'>shop</h3>
            <ul className='grid grid-cols-1 gap-1.5'>
              {
                categoryData.map((item,index)=>(
                  <li key={index}>
                    <Link to={item.url} className='font-normal text-sm text-gray3 capitalize'>{item.label}</Link>
                  </li>
                ))
              }
            </ul>
          </div>
          <div>
            <h3 className='font-bold text-black1 uppercase'>Help</h3>
            <ul className='grid grid-cols-1 gap-1.5'>
              {
                footerNavData.map((item,index)=>(
                  <li key={index}>
                    <Link to={item.url} className='font-normal text-sm text-gray3 capitalize'>{item.label}</Link>
                  </li>
                ))
              }
            </ul>
          </div>
          <div className=' '>
            <h3 className='font-bold text-black1 uppercase'>(052) 611-5711
company@domain.com</h3>
              <address className='font-normal text-sm text-gray3 capitalize not-italic'>575 Crescent Ave. Quakertown, PA 18951</address>
          </div>
          <div>
            <Link to='/'>
              <Images src={logo} />
            </Link>
          </div>
        </div>
        <div className='pt-16 flex justify-between'>
          <ul className='flex gap-6.5 items-center'>
            <li>
              <Link>
                <FaFacebook/>
              </Link>
            </li>
            <li>
              <Link>
                <FaFacebook/>
              </Link>
            </li>
            <li>
              <Link>
                <FaFacebook/>
              </Link>
            </li>
          </ul>
          <p className='font-normal text-sm text-gray3'>2020 Orebi Minimal eCommerce Figma Template by Adveits</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer