import React from 'react'
import Container from '../../components/common/Container'
import SectionHeading from '../../components/common/SectionHeading'
import ProductCard from '../../components/common/ProductCard'
import { productData } from '../../dummyData/productData'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';

const NewArrivals = ({ sectionTitle }) => {
    return (
        <section className='p-[128px_0_106px_0]'>
            <Container>
                <SectionHeading text={sectionTitle} />
                <div className='mt-12 relative '>
                    <button className="prev absolute left-0 top-50 top-[185px] size-16 -translate-y-1/2 z-20 size-21 rounded-full ☐ bg-black text-white cursor-pointer ☐ hover:bg-black/50 transition-all duration-300 flex items-center justify-center">Prev</button>
                    <button className="next absolute right-0 top-50 top-[185px] size-16 -translate-y-1/2 z-20 size-21 rounded-full ☐ bg-black cursor-pointer ☐ hover:bg-black/50 transition-all duration-300 flex items-center text-white justify-center">Next</button>
                    <Swiper
                        slidesPerView={4}
                        spaceBetween={40}
                        pagination={false}
                        loop={true}
                        navigation={{
                            nextEl: ".next",
                            prevEl: ".prev"
                        }}
                        modules={[Navigation]}
                        className="mySwiper" >
                        {
                            productData.map((item) => (
                                <SwiperSlide>
                                    <ProductCard name={item.name} price={item.price} category={item.category} image={item.image} isNew={item.isNew} discount={item.discount} />
                                </SwiperSlide>
                            ))}
                        {
                            productData.map((item) => (
                                <SwiperSlide>
                                    <ProductCard name={item.name} price={item.price} category={item.category} image={item.image} isNew={item.isNew} discount={item.discount} />
                                </SwiperSlide>
                            ))}
                    </Swiper>
                </div>
            </Container>
        </section >
    )
}

export default NewArrivals