import React, { useState } from 'react'
import Container from '../../components/common/Container'
import Testing from '../../components/testing/Testing'
import { decrement, increment } from '../../slices/counterSlice'
import { useDispatch, useSelector } from 'react-redux'
import SpecialOffer from './SpecialOffer'
import PhoneOffer from './PhoneOffer'
import NewArrivals from './NewArrivals'

const HomeIndex = () => {

  const [show, setShow] = useState(true)

  const count = useSelector(state => state.counter.value)
  const user = useSelector(state => state.userData)
  const dispatch = useDispatch()

  console.log(user)

  return (
    <>
      <div>
        <Container>
          <div>
            name: {user.name} <br />
            class: {user.class} <br />
            Sign: {user.sunSign}
          </div>
          <button onClick={()=>dispatch(decrement())}>decrement</button>
          <h1>count: {count} </h1>
          <button onClick={()=>dispatch(increment())}>increment</button>
          <Testing value={show} changeState={setShow}/>
        </Container>
      </div>
      <NewArrivals sectionTitle="New Arrivals"/>
      <SpecialOffer sectionTitle="Our Bestsellers"/>
      <PhoneOffer/>
      <SpecialOffer sectionTitle="Special Offers "/>
    </>
  )
}

export default HomeIndex