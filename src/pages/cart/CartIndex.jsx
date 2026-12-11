import React from 'react'
import Container from '../../components/common/Container'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import productImg from '../../assets/images/productimg.png'
import { IoClose } from 'react-icons/io5'
import Images from '../../components/ui/Images'
import Input from '../../components/ui/Input'
import PrimaryButton from '../../components/ui/PrimaryButton'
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
                            data.map((item, index) => (
                                <div className='px-5 py-7.5 grid grid-cols-4 items-center border-b border-[#f5f5f3]'>
                                    <div className='flex gap-5 items-center'>
                                        <IoClose className='text-xl cursor-pointer' />
                                        <div className='w-25 bg-amber-300 aspect-16/16'>
                                            <Images src={item.image} />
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
                    <div className='p-5 flex justify-between items-center'>
                        <div className='flex gap-3 items-center'>
                            <Input type="text" placeholder="Coupon" className="border border-footerbg py-2 px-3" />
                            <button className='cursor-pointer'> Apply Coupon</button>
                        </div>
                        <button className='cursor-pointer'>Update Cart</button>
                    </div>
                </div>
                <div className="w-[646px] mt-13.5 ml-auto">
                    <span className="text-base font-bold ☐ text-black1 block text-right">
                        Cart totals
                    </span>
                    <div className="mt-6 mb-8">
                        <table className="border border-[#f5f5f3] w-full" cellPadding={1} cellSpacing={1} border={1}>
                        <tr className="border-b border-[#f5f5f3] h-13.5">
                            <td className="w-1/2 border-r border-[#f5f5f3] px-5">subtaotal</td>
                            <td className="w-1/2 px-5">1000</td>
                        </tr>
                        <tr className="h-13.5">
                            <td className="w-1/2 border-r border-[#f5f5f3] px-5 ">subtaotal</td>
                            <td className="w-1/2 px-5">1000</td>
                        </tr>
                    </table>
                </div>
                <div className="flex justify-end">
                    <PrimaryButton text="Process to Checkout" />
                </div>
            </div>
        </Container>
        </section >
    )
}

export default CartIndex