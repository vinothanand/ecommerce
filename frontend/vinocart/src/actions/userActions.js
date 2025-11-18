import axios from 'axios'
import {
  clearError,
  loadUserFail,
  loadUserRequest,
  loadUserSuccess,
  loginFail,
  loginRequest,
  loginSuccess,
  logoutFail,
  logoutRequest,
  logoutSuccess,
  registerFail,
  registerRequest,
  registerSuccess,
  updatePasswordFail,
  updatePasswordRequest,
  updatePasswordSuccess,
  updateProfileFail,
  updateProfileRequest,
  updateProfileSuccess,
} from '../slice/authSlice'

export const login = (email, password) => async (dispatch) => {
  try {
    dispatch(loginRequest())
    const { data } = await axios.post(`/api/v1/login`, { email, password })
    dispatch(loginSuccess(data))
  } catch (error) {
    dispatch(loginFail(error.response.data.message))
  }
}

export const clearErrorAuth = (dispatch) => {
  dispatch(clearError())
}

export const register = (userData) => async (dispatch) => {
  console.log('userData',userData);
  try {
    dispatch(registerRequest())
    const config ={
        header :{
            'Content-Type' : 'multipart/form-data',
        }
    }
    const {data} = await axios.post(`/api/v1/register`, userData, config )
    console.log('response',data);
    dispatch(registerSuccess(data))
  } catch (error) {
    console.log('error',error);
    dispatch(registerFail(error.response.data.message))
  }
}

export const loadUser =()=> async (dispatch) => {
  try {
    dispatch(loadUserRequest())
    const {data} = await axios.get(`/api/v1/myprofile`)
    dispatch(loadUserSuccess(data))
  } catch (error) {
    console.log('error',error);
    dispatch(loadUserFail(error.response.data.message))
  }
}

export const logout =  async (dispatch) => {
  try {
    dispatch(logoutRequest())
    await axios.get(`/api/v1/logout`)
    dispatch(logoutSuccess())
  } catch (error) {
    console.log('error',error);
    dispatch(logoutFail(error.response.data.message))
  }
}

  export const updateProfile = (userData) => async (dispatch) => {
  try {
    dispatch(updateProfileRequest())
    const config ={
        header :{
            'Content-Type' : 'multipart/form-data',
        }
    }
    const {data} = await axios.put(`/api/v1/update`, userData, config )
    dispatch(updateProfileSuccess(data))
  } catch (error) {
    console.log('error',error);
    dispatch(updateProfileFail(error.response.data.message))
  }
}

  export const updatePassword = (formData) => async (dispatch) => {
    console.log('formData',formData);
  try {
    dispatch(updatePasswordRequest())
     const config ={
        header :{
            'Content-Type' : 'multipart/form-data',
        }
    }
    await axios.put(`/api/v1/password/change`, formData,config)
    dispatch(updatePasswordSuccess())
  } catch (error) {
    console.log('error',error);
    dispatch(updatePasswordFail(error.response.data.message))
  }
 }




