import React from 'react'
import Header from '../components/Header'
import {Link} from 'react-router-dom'
import { FaBackward } from 'react-icons/fa6'


function Paymentsucc() {
  return (
    <><Header />
    <div className="container min-h-screen flex items-center justify-center">
        <div className="md:grid md:grid-cols-2 px-20 my-10 items-center">
            <h1 className="text-blue-500 md:text-4x1"></h1>
            <p className='text-2xl my-10'>Thanku for purchasing with bookstore.Hope you have a good time with us..</p>
            <Link to={'/all-books'} className="flex items-center bg-blue-600 w-60 p-2 text-white font-bold"><FaBackward className="me-2"/>Explore More Books!!</Link>
            
        </div>
        <div className="flex justify-center items-center">
            <img src="https://i.pinimg.com/originals/0d/e4/1a/0de41a3c5953fba1755ebd416ec109dd.gif" alt="payment success" />
        </div>
    </div>
    </>
  )
}

export default Paymentsucc