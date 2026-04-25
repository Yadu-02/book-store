import { Profiler, useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Home from './user/pages/Home'
import Allbook from './user/pages/Allbook'
import Contact from './user/pages/Contact'
import Auth from './pages/Auth'
import Profile from './user/pages/Profile'
import Adminhome from './admin/pages/Adminhome'
import Admincollection from './admin/pages/Admincollection'
import Adminprofile from './admin/pages/Adminprofile'
import Preloader from './components/Preloader'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './user/components/Header'
import Footer from './components/Footer'
import Paymenterr from './user/pages/Paymenterr'
import Paymentsucc from './user/pages/Paymentsucc'
import Viewbook from './user/pages/ViewBook'
import Pnf from './pages/Pnf'
import { routeGuardContext } from './ContextAPI/AuthContext'

function App() {
  const [count, setCount] = useState(0)

  const [loader, setLoader] = useState(false)

  const [role, authorized, setAuthorized] =useContext(routeGuardContext)

  setTimeout(() => {
    setLoader(false)
  }, 5000);

  return (
    <>
      {/* */}
      <Routes>
        <Route path='/' element={loader ? <Preloader /> : <Home />} />
        <Route path='/all-book' element={<Allbook />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />

        {/* user */}
        {role=='user' &&
          <>
          <Route path='user/profile' element={<Profile />} />
          <Route path='user/view-book/:id' element={<Viewbook />} />
          <Route path='/payment-success' element={<Paymentsucc />} />
          <Route path='/payment-failed' element={<Paymenterr />} />
  
        </>}
        {/* admin */}

        {role=='admin' &&
        <>
          <Route path='/admin/home' element={<Adminhome />} />
          <Route path='/admin/collection' element={<Admincollection />} />
          <Route path='/admin/profile' element={<Adminprofile />} />
        </>}

        <Route path='/*' element={<Pnf/>}/>
      </Routes>
    </>
  )
}

export default App
