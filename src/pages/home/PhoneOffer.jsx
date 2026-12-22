import React from 'react'
import offerbg from '../../assets/images/phoneoffer.png'
import PrimaryButton from '../../components/ui/PrimaryButton'
import { Link } from 'react-router-dom'

const PhoneOffer = () => {
    return (
        <section>
            <Container>
                <div style={{ backgroundImage: url($(offerbg)) }} className='py-15'>
                    <div className='max-w-[531px]'>
                        <h3>Phone of the year</h3>
                        <Peragraph text="Lorem Ipsum is simply dummy text of the printing and typesetting industry orem Ipsum.." />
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