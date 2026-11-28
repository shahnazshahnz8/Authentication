  import React from 'react'
  import { Link } from 'react-router-dom'
  
  const Home = () => {
    return (
      <div className='flex justify-center items-center h-screen '>
      <Link to="/"><button className='py-5 px-20 bg-teal-600 rounded-md'>Back to Registration</button></Link>
      </div>
    )
  }
  
  export default Home
  