import React from 'react'
import Container from '../../components/common/Container'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import productImg from '../../assets/images/productimg.png'
import { IoClose } from 'react-icons/io5'
import Images from '../../components/ui/Images'
const data = [
    {
        id: 1,
        name: "sunglasses",
        price: "10.00",
        image: productImg,
        quantity: 2,
    },
    {
        id: 2,
        name: "cap",
        price: "10.00",
        image: productImg,
        quantity: 3,
    },
]
const CartIndex = () => {
    return (
        <section className='py-31'>
            <Container>
                <Breadcrumbs label="Cart" rootLabel="Home" rootUrl="/" />
                <div className='mt-34 border-input'>
                    {/* table header */}
                    <div className='bg-[#F5F5F3] px-5 py-8 grid grid-cols-4'>
                        <span className='text-base font-bold text-black1'>Product</span>
                        <span className='text-base font-bold text-black1'>Price</span>
                        <span className='text-base font-bold text-black1'>Quantity</span>
                        <span className='text-base font-bold text-black1'>Total</span>
                    </div>
                    {/* table body */}
                    <div className=''>
                        {
                            data.map((item,index)=>(
                                <div className='px-5 py-7.5 grid grid-cols-4 items-center border-b border-[#f5f5f3]'>
                                    <div className='flex gap-5 items-center'>
                                        <IoClose className='text-xl cursor-pointer' />
                                        <div className='w-25 bg-amber-300 aspect-16/16'>
                                            <Images src={item.image}/>                                        
                                        </div>
                                        <h5 className='font-bold ☐ text-black1 text-base'>{item.name}</h5>
                                    </div>
                                    <div className='font-bold text-primary text-xl'>${item.price}</div>
                                    <div>
                                        <div className='border text-gray1 border-[#F5F5F3] inline-flex h-9 justify-between items-center px-5 gap-10'>
                                            <button className='cursor-pointer'>-</button>
                                            <span>{item.quantity}</span>
                                            <button className='cursor-pointer'>+</button>
                                        </div>
                                    </div>
                                    <div className='font-bold text-primary text-xl'>${item.quantity * item.price}</div>
                                </div>
                            ))}
                    </div>
                    {/* table footer */}
                </div>
            </Container>
        </section>
    )
}

export default CartIndex