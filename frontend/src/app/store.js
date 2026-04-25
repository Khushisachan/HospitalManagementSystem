import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import appointmentReducer from '../features/appointment/appointmentSlice'

/**
 * store.js - the central Redux store.
 *
 * Redux Toolkit's configureStore automatically:
 * - Combines reducers
 * - Adds Redux DevTools support
 * - Adds thunk middleware for async actions
 *
 * Any component can: useSelector(state => state.auth) to READ
 *                    useDispatch() to WRITE/UPDATE
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    appointment: appointmentReducer,
  }
})
