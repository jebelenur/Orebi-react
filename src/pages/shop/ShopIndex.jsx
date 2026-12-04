import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../../slices/counterSlice'

const ShopIndex = () => {
    const count = useSelector(state => state.counter.value)
    const dispatch = useDispatch()

  
  return (
    <div>
      <button onClick={()=>dispatch(decrement())}>decrement</button>
      <h1>count: {count} </h1>
      <button onClick={()=>dispatch(increment())}>increment</button>
    </div>
  )
}

export default ShopIndex