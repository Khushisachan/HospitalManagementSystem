import { createSlice } from '@reduxjs/toolkit'

/**
 * appointmentSlice.js - manages appointment state.
 * Stores selected doctor and the booking being made.
 */
const appointmentSlice = createSlice({
  name: 'appointment',
  initialState: {
    selectedDoctor: null,
    myAppointments: [],
  },
  reducers: {
    setSelectedDoctor(state, action) {
      state.selectedDoctor = action.payload
    },
    setMyAppointments(state, action) {
      state.myAppointments = Array.isArray(action.payload) ? action.payload : []
    },
    clearSelectedDoctor(state) {
      state.selectedDoctor = null
    }
  }
})

export const { setSelectedDoctor, setMyAppointments, clearSelectedDoctor } = appointmentSlice.actions
export default appointmentSlice.reducer
