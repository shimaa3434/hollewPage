import { useThree } from '@react-three/fiber'
import gsap from 'gsap'
import React, { useEffect } from 'react'
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const CameraAinemed = () => {
    const {camera} = useThree()

    useEffect(()=>{
        gsap.to(camera.position, {
            x: 10,
            y: 0.5,
            z: 5, 
            duration: 4,
            ease: "power2.out"
        });
        gsap.to(camera.position, {
            x: 8,
            y: 0.8,
            z: 4.2,
            scrollTrigger: {
                trigger: "#about",
                start: "top 80%",
                end: "60% 40%",
                scrub: 1,
      },
      immediateRender : false
        })
    }, [camera])
  return null
}

export default CameraAinemed