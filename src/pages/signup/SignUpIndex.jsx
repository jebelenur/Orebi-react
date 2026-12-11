import React from 'react'
import Container from '../../components/common/Container'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Para from '../../components/ui/Para'
import Line from '../../components/common/Line'
import SectionHeading from '../../components/common/SectionHeading'
import Input from '../../components/ui/Input'
import PrimaryButton from '../../components/ui/PrimaryButton'

const SignUpIndex = () => {
    return (
        <section className='pt-[124px] pb-[140px] '>
            <Container>
                <Breadcrumbs label="Sign Up" rootUrl="/" rootLabel="Home" />
                <Para text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the." className="max-w-[644px] mt-[127px] " />
                <Line className='mt-[62px] mb-[57px] ' />
                <form className='max-w-[1055px] mt-10.5'>
                    <SectionHeading text="Your Personal Details" />
                    <div className='gap-10 grid grid-cols-2'>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>First Name</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="First Name" name="firstname" type="text" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Last Name</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="Last Name" name="lastname" type="text" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Email Address</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="company@domain.com" name="email" type="email" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Telephone</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="Your Phone Number" name="telephone" type="text" />
                        </div>
                    </div>
                    <Line className='mt-[62px] mb-[57px]' />
                    <SectionHeading text="New Customer" />
                    <div className='gap-10 grid grid-cols-2'>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Address 1</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="4279 Zboncak Port Suite 6212" name="address1" type="text" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Address 2</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="-" name="address2" type="text" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>City</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="Your City" name="city" type="text" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Post Code</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="05228" name="postcode" type="text" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Division</label>
                            <select name="division" defaultValue="" className="border-b border-line py-4 outline-0 bg-transparent">
                                <option value="" disabled>Select Division</option>
                                <option value="Barishal">Barishal</option>
                                <option value="Chattogram">Chattogram</option>
                                <option value="Dhaka">Dhaka</option>
                                <option value="Khulna">Khulna</option>
                                <option value="Mymensingh">Mymensingh</option>
                                <option value="Rajshahi">Rajshahi</option>
                                <option value="Rangpur">Rangpur</option>
                                <option value="Sylhet">Sylhet</option>
                            </select>
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>District</label>
                            <select name="district" defaultValue="" className="border-b border-line py-4 outline-0 bg-transparent">
                                <option value="" disabled>Select District</option>
                                <option value="Dhaka">Dhaka</option>
                                <option value="Gazipur">Gazipur</option>
                                <option value="Narayanganj">Narayanganj</option>
                                <option value="Chattogram">Chattogram</option>
                                <option value="Cumilla">Cumilla</option>
                                <option value="Sylhet">Sylhet</option>
                                <option value="Rajshahi">Rajshahi</option>
                                <option value="Khulna">Khulna</option>
                                <option value="Barishal">Barishal</option>
                                <option value="Rangpur">Rangpur</option>
                                <option value="Mymensingh">Mymensingh</option>
                            </select>
                        </div>
                    </div>
                    <Line className='mt-[62px] mb-[57px]' />
                    <SectionHeading text="Your Password" />
                    <div className='gap-10 grid grid-cols-2'>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Password</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="Password" name="password" type="password" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Repeat Password</label>
                            <Input className="border-b border-line py-4 outline-0" placeholder="Repeat Password" name="repeatpass" type="password" />
                        </div>
                    </div>
                    <Line className='mt-[62px] mb-[57px]' />
                    <div className='flex flex-col gap-5'>
                        <label className='flex items-center gap-3 cursor-pointer'>
                            <input type="checkbox" name="privacy" className="w-4 h-4 accent-primary cursor-pointer" required />
                            <span className='text-base text-gray1'>I have read and agree to the <a href="/privacy-policy" className='text-black1 font-bold hover:text-primary'>Privacy Policy</a></span>
                        </label>
                        <label className='flex items-center gap-3 cursor-pointer'>
                            <input type="checkbox" name="newsletter" className="w-4 h-4 accent-primary cursor-pointer" />
                            <span className='text-base text-gray1'>Subscribe to our newsletter</span>
                        </label>
                    </div>
                    <PrimaryButton type='submit' text="Log In" className='mt-7.25 py-4 px-20' />
                </form>
            </Container>
        </section>
    )
}

export default SignUpIndex