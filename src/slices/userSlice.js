import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  id: '1983891091',
  name: 'lion',
  class: '13',
  sunSign: 'taurus',
};

export const userSlice = createSlice({
  name: 'userdata',
  initialState,
  reducers: {
    userData: (state, action) => {
      Object.assign(state, action.payload);
    },
  },
});

export const { userData } = userSlice.actions;
export default userSlice.reducer;