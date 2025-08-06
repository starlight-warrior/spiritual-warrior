// src/features/itemsSlice.js
import { createSlice } from '@reduxjs/toolkit'
import initialData from '../data/love_power_here_now.json'
console.log('Initial JSON from import:', initialData)

const itemsSlice = createSlice({
  name: 'items',
  initialState: { items: initialData || [], status: 'idle', error: null },
  reducers: {
    setItems(state, action) {
      state.items = action.payload
    },
  },
})

export const { setItems } = itemsSlice.actions
export default itemsSlice.reducer
