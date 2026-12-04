import { createSlice } from '@reduxjs/toolkit'
// import { PayloadAction } from '@reduxjs/toolkit'
// import { RootState } from '../../app/store'


const initialState = {
  value: 50
}

export const counterSlice = createSlice({
  name: 'counter',
  
  initialState,
  reducers: {
    increment: state => {
      
      state.value += 1
    },
    decrement: state => {
      state.value -= 1
    },
    
    incrementByAmount: (state, action) => {
      state.value += action.payload
    }
  }
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = counterSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state) => state.counter.value

export default counterSlice.reducer