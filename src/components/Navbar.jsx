import React from 'react'

const Navbar = () => {
  return (
    <div className='absoluto inset-0 z-10 w-full'>
      <div className="container flex justify-between items-center py-7">
        <a href="#" className="uppercase font-semibold text-2xl">halloween</a>
        <ul className="flex items-center gap-12 ">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#" className="btn custom_btn">Git code</a></li>
        </ul>
      </div>
    </div>
    
  )
}

export default Navbar