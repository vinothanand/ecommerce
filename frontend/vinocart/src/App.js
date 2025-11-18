import './App.css'
import Footer from './components/layouts/Footer'
import Header from './components/layouts/Header'
import Home from './components/Home'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastContainer } from 'react-toastify'
import ProductDetail from './components/product/ProductDetail';
import ProductSearch from './components/product/ProductSearch';
import Login from './components/user/Login';
import Register from './components/user/Register';
import { useEffect } from 'react';
import store from './Store'
import { loadUser } from './actions/userActions';
import Profile from './components/user/Profile';
import ProtectedRoute from './components/layouts/ProtectedRoute';
import UpdateProfile from './components/user/UpdateProfile';
import UpdatePassword from './components/user/UpdatePassword';

function App() {

  useEffect(() => {
  store.dispatch(loadUser())
})

  return (
    <Router>
      <div className="App">
        <HelmetProvider>
        <Header />
        <div className="container container-fluid">
        <ToastContainer />
        <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/product/:id" element={<ProductDetail />}/>
         <Route path="/search/:keyword" element={<ProductSearch />}/>
          <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
          <Route path="/myprofile" element={<ProtectedRoute><Profile /></ProtectedRoute>}/>
          <Route path="/myprofile/update" element={<ProtectedRoute><UpdateProfile /></ProtectedRoute>}/>
           <Route path="/password/change" element={<UpdatePassword />}/>
        </Routes>
        </div>
        <Footer />
        </HelmetProvider>
      </div>
    </Router>
  )
}

export default App
