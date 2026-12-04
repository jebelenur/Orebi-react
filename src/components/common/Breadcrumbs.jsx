import React from 'react'
import Container from './Container'
import { MdKeyboardArrowRight } from 'react-icons/md'
import { Link } from 'react-router-dom'

const Breadcrumbs = ({label, rootLabel, rootUrl}) => {
  return (
    <div>
        <h3 className='text-[49px] font-bold capitalize text-black1 '>{label}</h3>
        <h6 className='flex items-center gap-2 mt-2.75'>
            <Link to={rootUrl}>{rootLabel}</Link>
            <MdKeyboardArrowRight/>{label}</h6>
    </div>
  )
}

export default Breadcrumbs