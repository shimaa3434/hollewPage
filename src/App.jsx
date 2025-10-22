import Navbar from "./components/Navbar"
import Hero from "./sections/Hero"
import About from "./sections/About"
import {Canvas} from "@react-three/fiber"
import {Ghost} from "./components/Ghost"
import {OrbitControls, Center} from "@react-three/drei"
import CTA from "./sections/CTA"
import CameraAinemed from "./components/CameraAinemed"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger)

function App() {
  const GhostRef= useRef(null)
  useGSAP(()=>{
    gsap.to(GhostRef.current, {
      y: "55vw",
      x: "-24vw",
      scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
        end: "60% 40%",
        scrub: 1,
      }
    })
  },[])
  return (
    <>
    <figure ref={GhostRef} className="absolute top-[11vh] z-20" style={{width: "100vw", height: "100vh"}}>
    <Canvas shadows camera={{position: [10, 20, 0], fov: 30}}>
      <ambientLight intensity={1}/>
      <directionalLight position={[3, 3, 3]} intensity={1.5}/>
      <Center>
        <Ghost />
      </Center>
      <CameraAinemed />
      <OrbitControls enableZoom={false}/>
    </Canvas>
    </figure>
     <Navbar />
     <Hero />
     <About />
     <CTA />
    </>
  )
}

export default App
