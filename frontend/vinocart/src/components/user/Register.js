import { Fragment, useEffect, useState } from 'react'
import MetaData from '../layouts/MetaData'
import { useDispatch, useSelector } from 'react-redux'
import { clearErrorAuth, register } from '../../actions/userActions'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.authState,
  )

  const [userData, setUserData] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [avatar, setAvatar] = useState('')
  const [avatarPreview, setAvatarPreview] = useState(
    '/images/default_avatar.png',
  )

  const onChange = (e) => {
    if (e.target.name === 'avatar') {
      const reader = new FileReader()
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvatarPreview(reader.result)
          setAvatar(e.target.files[0])
        }
      }
      reader.readAsDataURL(e.target.files[0])
    } else {
      setUserData({ ...userData, [e.target.name]: e.target.value })
    }
  }

  const submitHandler = (e) => {
    e.preventDefault();
    const formData = new FormData()
    formData.append('name', userData.name)
    formData.append('email', userData.email)
    formData.append('password', userData.password)
    formData.append('avatar', avatar)
    console.log('formData', formData);
    dispatch(register(formData))
    isAuthenticated && navigate('/')
  }

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/')
      return;
    }
    if (error) {
      toast(error, {
        position: 'bottom-center',
        type: 'error',
        onOpen: () => {
          dispatch(clearErrorAuth)
        },
      })
      return
    }
  }, [error]);
  
  return (
    <Fragment>
      <MetaData title={'Register'} />
      <div className="row wrapper">
        <div className="col-10 col-lg-5">
          <form
            onSubmit={submitHandler}
            className="shadow-lg"
            encType="multipart/form-data"
          >
            <h1 className="mb-3">Register</h1>

            <div className="form-group">
              <label htmlFor="email_field">Name</label>
              <input
                name="name"
                type="name"
                id="name_field"
                className="form-control"
                value={userData.name}
                onChange={onChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email_field">Email</label>
              <input
                name="email"
                type="email"
                id="email_field"
                className="form-control"
                value={userData.email}
                onChange={onChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password_field">Password</label>
              <input
                name="password"
                type="password"
                id="password_field"
                className="form-control"
                value={userData.password}
                onChange={onChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="avatar_upload">Avatar</label>
              <div className="d-flex align-items-center">
                <div>
                  <figure className="avatar mr-3 item-rtl">
                    <img
                      src={avatarPreview}
                      className="rounded-circle"
                      alt="image"
                    />
                  </figure>
                </div>
                <div className="custom-file">
                  <input
                    type="file"
                    name="avatar"
                    className="custom-file-input"
                    id="customFile"
                    onChange={onChange}
                  />
                  <label className="custom-file-label" htmlFor="customFile">
                    Choose Avatar
                  </label>
                </div>
              </div>
            </div>

            <button
              id="register_button"
              type="submit"
              className="btn btn-block py-3"
              disabled={loading}
            >
              REGISTER
            </button>
          </form>
        </div>
      </div>
    </Fragment>
  )
}
