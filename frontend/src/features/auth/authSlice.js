import { createSlice } from '@reduxjs/toolkit'
import { jwtDecode } from 'jwt-decode'

/**
 * authSlice.js - manages authentication state globally.
 *
 * State:
 *   token - the JWT string
 *   user  - decoded user info (name, role, userId)
 *   isAuthenticated - boolean
 *
 * On app load: reads token from localStorage so user stays logged in after refresh.
 * setCredentials: called after login/register to store the token
 * logout: clears everything
 */

// Helper to load initial state from localStorage (survives page refresh)
function loadInitialState() {
  try {
    const token = localStorage.getItem('hms_token')
    if (token) {
      const decoded = jwtDecode(token)
      // Check if token is still valid (not expired)
      if (decoded.exp * 1000 > Date.now()) {
        return {
          token,
          user: { name: decoded.name, role: decoded.role, userId: decoded.sub },
          isAuthenticated: true
        }
      }
    }
  } catch (e) { /* ignore */ }
  return { token: null, user: null, isAuthenticated: false }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: loadInitialState(),
  reducers: {
    setCredentials(state, action) {
      const { token, name, role, userId } = action.payload
      state.token = token
      state.user = { name, role, userId }
      state.isAuthenticated = true
      localStorage.setItem('hms_token', token) // persist to localStorage
    },
    logout(state) {
      state.token = null
      state.user = null
      state.isAuthenticated = false
      localStorage.removeItem('hms_token')
    }
  }
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer
