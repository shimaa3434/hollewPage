import React from 'react'
import bgimage from "../assets/images/bgimage.jpeg"

const About = () => {
  return (
    <div className='relative' id="about">
      <img src={bgimage}/>
      <div className='absolute bottom-1/3 right-1/20 w-2xl text-2xl leading-10 bg-[#00000070] px-8 py-6 rounded-4xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut beatae accusamus accusantium porro facere? Illum quo quia tempora iste illo.</div>
    </div>
  )
}

export default About