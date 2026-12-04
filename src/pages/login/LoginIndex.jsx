import React from 'react'
import Container from '../../components/common/Container'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Para from '../../components/ui/Para'
import Line from '../../components/common/Line'
import SectionHeading from '../../components/common/SectionHeading'
import PrimaryButton from '../../components/ui/PrimaryButton'
import Input from '../../components/ui/Input'

const LoginIndex = () => {
  return (
    <section className='pt-[124px] pb-[140px] '>
        <Container>
            <Breadcrumbs label="Login" rootUrl="/" rootLabel="Home" />
            <Para text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the." className="max-w-[644px] mt-[127px] " />
            <Line className='mt-[62px] mb-[57px] '/>
            <SectionHeading text="returning customer"/>
            <form className='max-w-[1055px] mt-10.5' >
                <div className=' gap-10 grid grid-cols-2'>
                    <div className='flex flex-col'>
                        <label className='text-base font-bold'> Email Address </label>
                        <Input className="border-b border-line py-4 outline-0" placeholder="company@domain.com"
                        name="email" type="email" />
                    </div>
                    <div className='flex flex-col'>
                        <label className='text-base font-bold'> Password </label>
                        <Input className="border-b border-line py-4 outline-0" placeholder="*******"
                        name="password" type="password" />
                    </div>
                </div>
                <PrimaryButton type='submit' text="Log In" className='mt-7.25 py-4 px-20'/>
            </form>
            <Line className='mt-[70px] mb-[58px] '/>
            <SectionHeading text="new customer"/>
            <Para text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the." className="max-w-[644px] mt-9.5 " />
            <PrimaryButton text="Continue" className='mt-7.25 py-4 px-20'/>
        </Container>
    </section>
  )
}

export default LoginIndex