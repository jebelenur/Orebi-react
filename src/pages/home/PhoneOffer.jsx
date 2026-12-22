import React from 'react'
import offerbg from '../../assets/images/phoneoffer.png'
import PrimaryButton from '../../components/ui/PrimaryButton'
import { Link } from 'react-router-dom'
import SectionHeading from '../../components/common/SectionHeading'
import Para from '../../components/ui/Para'
import Container from '../../components/common/Container'

const PhoneOffer = () => {
    return (
        <section>
            <Container>
                <div style={{ backgroundImage: `url(${offerbg})` }} className='py-15 grid grid-cols-[633px_auto] gap-12.5'>
                    <div/>
                    <div className='max-w-[531px]'>
                        <SectionHeading text="Phone of the year" />
                        <Para text="Lorem Ipsum is simply dummy text of the printing and typesetting industry orem Ipsum.." className='pb-11 pt-9.5' />
                        <Link to='/shop'>
                            <PrimaryButton text="shop now" />
                        </Link>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default PhoneOffer