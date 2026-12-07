import React from 'react'
import Container from '../common/Container'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Breadcrumbs from '../common/Breadcrumbs'

const data = [
        {
            id: 1,
            label: "Dashboard",
            url: "/dashboard"
        },
        {
            id: 2,
            label: "Others",
            url: "/others"
        },
        {
            id: 3,
            label: "Downloads",
            url: "/downloads"
        },
        {
            id: 4,
            label: "Address",
            url: "/address"
        },
        {
            id: 5,
            label: "Account Details",
            url: "/account-details"
        }
    ]

const MyAccountLayout = () => {

    const pathname = useLocation()

    return (
        <div className='py-31'>
            <Container>
                <Breadcrumbs label="My Account" rootUrl="/" rootLabel="Home" />
                <div className='grid grid-cols-[232px_auto] gap-10 mt-32'>
                    <div className=''>
                        <ul className="flex flex-col">
                            {data.map((item, index) => (
                                <li key={index} className={`border-b border-gray-200 py-4 font-semibold text-base transition-all duration-300 cursor-pointer ${item.url === pathname.pathname ? `text-primary` : `text-[#767676] hover:text-primary`}`}>
                                    <Link to={item.url}>{item.label}</Link>
                                </li>
                            ))}
                            <li className='py-4'>
                                <button className=" font-semibold text-base text-[#767676] hover:text-primary transition-all duration-300 cursor-pointer">Logout</button>
                            </li>
                        </ul>
                    </div>
                    <div className=''>
                        <Outlet />
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default MyAccountLayout