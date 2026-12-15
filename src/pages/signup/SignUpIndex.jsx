
import React, { useState } from 'react'
import Container from '../../components/common/Container'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Para from '../../components/ui/Para'
import Line from '../../components/common/Line'
import SectionHeading from '../../components/common/SectionHeading'
import Input from '../../components/ui/Input'
import PrimaryButton from '../../components/ui/PrimaryButton'

const SignUpIndex = () => {
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        telephone: "",
        address1: "",
        address2: "",
        city: "",
        postcode: "",
        division: "",
        district: "",
        password: "",
        repeatpass: "",
        privacy: false,
        newsletter: false
    })

    const [errors, setErrors] = useState({
        firstname: "",
        lastname: "",
        email: "",
        telephone: "",
        address1: "",
        city: "",
        postcode: "",
        division: "",
        district: "",
        password: "",
        repeatpass: "",
        privacy: ""
    })

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        const phoneRegex = /^\+?[0-9\s()-]{7,20}$/

        let newError = {
            firstname: "",
            lastname: "",
            email: "",
            telephone: "",
            address1: "",
            city: "",
            postcode: "",
            division: "",
            district: "",
            password: "",
            repeatpass: "",
            privacy: ""
        }

        if (!formData.firstname.trim()) {
            newError.firstname = "First name is required"
        } else if (formData.firstname.trim().length > 16) {
            newError.firstname = "First name must be less than 16 characters"
        }

        if (!formData.lastname.trim()) {
            newError.lastname = "Last name is required"
        } else if (formData.lastname.trim().length > 16) {
            newError.lastname = "Last name must be less than 16 characters"
        }

        if (!formData.email.trim()) {
            newError.email = "Email is required"
        } else if (!emailRegex.test(formData.email.trim())) {
            newError.email = "Please enter a valid email"
        }

        if (!formData.telephone.trim()) {
            newError.telephone = "Telephone is required"
        } else if (!phoneRegex.test(formData.telephone.trim()) || formData.telephone.replace(/\D/g, "").length < 7 || formData.telephone.replace(/\D/g, "").length > 15) {
            newError.telephone = "Please enter a valid telephone number"
        }

        if (!formData.address1.trim()) {
            newError.address1 = "Address is required"
        }

        if (!formData.city.trim()) {
            newError.city = "City is required"
        }

        if (!formData.postcode.trim()) {
            newError.postcode = "Post code is required"
        }

        if (!formData.division) {
            newError.division = "Please select a division"
        }

        if (!formData.district) {
            newError.district = "Please select a district"
        }

        if (!formData.password) {
            newError.password = "Password is required"
        } else if (formData.password.length < 8) {
            newError.password = "Password must be at least 8 characters"
        }

        if (!formData.repeatpass) {
            newError.repeatpass = "Please repeat your password"
        } else if (formData.password !== formData.repeatpass) {
            newError.repeatpass = "Passwords do not match"
        }

        if (!formData.privacy) {
            newError.privacy = "You must agree to the Privacy Policy"
        }

        setErrors(newError)

        if (Object.values(newError).some((item) => item !== "")) {
            return
        }

        console.log(formData)
    }

    return (
        <section className='pt-[124px] pb-[140px]'>
            <Container>
                <Breadcrumbs label="Sign Up" rootUrl="/" rootLabel="Home" />
                <Para text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the." className="max-w-[644px] mt-[127px]" />
                <Line className='mt-[62px] mb-[57px]' />
                <form className='max-w-[1055px] mt-10.5' onSubmit={handleSubmit}>
                    <SectionHeading text="Your Personal Details" />
                    <div className='gap-10 grid grid-cols-2'>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>First Name</label>
                            <Input onChange={handleChange} value={formData.firstname} className="border-b border-line py-4 outline-0" placeholder="First Name" name="firstname" type="text" />
                            {errors.firstname && <p className='text-red-500 text-sm mt-2'>{errors.firstname}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Last Name</label>
                            <Input onChange={handleChange} value={formData.lastname} className="border-b border-line py-4 outline-0" placeholder="Last Name" name="lastname" type="text" />
                            {errors.lastname && <p className='text-red-500 text-sm mt-2'>{errors.lastname}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Email Address</label>
                            <Input onChange={handleChange} value={formData.email} className="border-b border-line py-4 outline-0" placeholder="company@domain.com" name="email" type="email" />
                            {errors.email && <p className='text-red-500 text-sm mt-2'>{errors.email}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Telephone</label>
                            <Input onChange={handleChange} value={formData.telephone} className="border-b border-line py-4 outline-0" placeholder="Your Phone Number" name="telephone" type="tel" />
                            {errors.telephone && <p className='text-red-500 text-sm mt-2'>{errors.telephone}</p>}
                        </div>
                    </div>
                    <Line className='mt-[62px] mb-[57px]' />
                    <SectionHeading text="New Customer" />
                    <div className='gap-10 grid grid-cols-2'>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Address 1</label>
                            <Input onChange={handleChange} value={formData.address1} className="border-b border-line py-4 outline-0" placeholder="4279 Zboncak Port Suite 6212" name="address1" type="text" />
                            {errors.address1 && <p className='text-red-500 text-sm mt-2'>{errors.address1}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Address 2</label>
                            <Input onChange={handleChange} value={formData.address2} className="border-b border-line py-4 outline-0" placeholder="-" name="address2" type="text" />
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>City</label>
                            <Input onChange={handleChange} value={formData.city} className="border-b border-line py-4 outline-0" placeholder="Your City" name="city" type="text" />
                            {errors.city && <p className='text-red-500 text-sm mt-2'>{errors.city}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Post Code</label>
                            <Input onChange={handleChange} value={formData.postcode} className="border-b border-line py-4 outline-0" placeholder="05228" name="postcode" type="text" />
                            {errors.postcode && <p className='text-red-500 text-sm mt-2'>{errors.postcode}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Division</label>
                            <select onChange={handleChange} value={formData.division} name="division" className="border-b border-line py-4 outline-0 bg-transparent">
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
                            {errors.division && <p className='text-red-500 text-sm mt-2'>{errors.division}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>District</label>
                            <select onChange={handleChange} value={formData.district} name="district" className="border-b border-line py-4 outline-0 bg-transparent">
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
                            {errors.district && <p className='text-red-500 text-sm mt-2'>{errors.district}</p>}
                        </div>
                    </div>
                    <Line className='mt-[62px] mb-[57px]' />
                    <SectionHeading text="Your Password" />
                    <div className='gap-10 grid grid-cols-2'>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Password</label>
                            <Input onChange={handleChange} value={formData.password} className="border-b border-line py-4 outline-0" placeholder="Password" name="password" type="password" />
                            {errors.password && <p className='text-red-500 text-sm mt-2'>{errors.password}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label className='text-base font-bold'>Repeat Password</label>
                            <Input onChange={handleChange} value={formData.repeatpass} className="border-b border-line py-4 outline-0" placeholder="Repeat Password" name="repeatpass" type="password" />
                            {errors.repeatpass && <p className='text-red-500 text-sm mt-2'>{errors.repeatpass}</p>}
                        </div>
                    </div>
                    <Line className='mt-[62px] mb-[57px]' />
                    <div className='flex flex-col gap-5'>
                        <div>
                            <label className='flex items-center gap-3 cursor-pointer'>
                                <input onChange={handleChange} checked={formData.privacy} type="checkbox" name="privacy" className="w-4 h-4 accent-primary cursor-pointer" />
                                <span className='text-base text-gray1'>I have read and agree to the <a href="/privacy-policy" className='text-black1 font-bold hover:text-primary'>Privacy Policy</a></span>
                            </label>
                            {errors.privacy && <p className='text-red-500 text-sm mt-2'>{errors.privacy}</p>}
                        </div>
                        <label className='flex items-center gap-3 cursor-pointer'>
                            <input onChange={handleChange} checked={formData.newsletter} type="checkbox" name="newsletter" className="w-4 h-4 accent-primary cursor-pointer" />
                            <span className='text-base text-gray1'>Subscribe to our newsletter</span>
                        </label>
                    </div>
                    <PrimaryButton type='submit' text="Create Account" className='mt-7.25 py-4 px-20' />
                </form>
            </Container>
        </section>
    )
}

export default SignUpIndex
