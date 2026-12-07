import React, { useState } from 'react'
import Container from '../../components/common/Container'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import SectionHeading from '../../components/common/SectionHeading'
import Input from '../../components/ui/Input'
import PrimaryButton from '../../components/ui/PrimaryButton'
import mapbg from '../../assets/images/map.png'
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemPanel,
} from 'react-accessible-accordion';
import Images from '../../components/ui/Images'
import { FaMinus, FaPlus } from 'react-icons/fa'

 const data = [
    {
      id: 1,
      title: "Germany Office",
      list: ["575 Crescent Ave. Quakertown, PA 18951", "+432 533 12 523", "info@domain.com", "Mon Fri: 9am 6pm"]
    },
    {
      id: 2,
      title: "Slovakia Office",
      list: ["575 Crescent Ave. Quakertown, PA 18951", "+432 533 12 523", "info@domain.com", "Mon Fri: 9am 6pm"]
    },
    {
      id: 3,
      title: "Lithuania Office",
      list: ["575 Crescent Ave. Quakertown, PA 18951", "+432 533 12 523", "info@domain.com", "Mon Fri: 9am 6pm"]
    },
  ]

const ContactIndex = () => {

  const [activeItem, setActiveItem] = useState()

  return (
    <section className='py-31'>
      <Container>
        <Breadcrumbs label="Contacts" rootUrl="/" rootLabel="Home" />
        <SectionHeading className="mt-31" text="Fill up a Form" />
        <form className='max-w-[780px] mt-10.5'>
          <div className='gap-6 grid grid-cols-1'>
            <div className='flex flex-col'>
              <label className='text-base font-bold'>Name</label>
              <Input className="border-bborder-line py-4 outline-0" placeholder="Your Name" name="name" type="email" />
            </div>
            <div className='flex flex-col'>
              <label className='text-base font-bold'> Email Address</label>
              <Input className="border-bborder-line py-4 outline-0" placeholder="company@domain.com" name="email" type="email" />
            </div>
            <div className='flex flex-col'>
              <label className='text-base font-bold'>Message</label>
              <textarea className="border-b border-line py-4 outline-0 min-h-25" placeholder='Your Message'>
              </textarea>
            </div>
          </div>
          <PrimaryButton text="Continue" className='mt-7.25 py-4 px-20' />
        </form>
        <div className='h-[572px] w-full mt-35 relative'>
          <Images src={mapbg} alt="img" className="w-full h-full object-cover" />
          <div className='w-[450px] bg-white absolute top-1/2 -translate-y-1/2 left-20'>
            <Accordion>
              {data.map((item) => (
                <AccordionItem key={item.id} className="border-b border-[#D8D8D8] last:border-b-8">
                  <AccordionItemHeading onClick={()=>setActiveItem(item.id)} className='cursor-pointer'>
                    <AccordionItemButton className="px-5 py-7.5 text-base text-black1 font-bold flex justify-between items-center">
                      {item.title}
                      {
                        activeItem == item.id ?
                        <FaMinus/>
                        :
                        <FaPlus/>
                      }
                    </AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel>
                    <ul className="grid grid-cols-1 gap-y-2.5 px-5 pb-7.5">
                      {item?.list.map((listItem, listIndex) => (
                        <li key={listIndex} className="text-base text-[#767676] font-normal">
                          {listItem}
                        </li>
                      ))}
                    </ul>
                  </AccordionItemPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ContactIndex