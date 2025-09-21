"use client"
import Aos from "aos"
import "aos/dist/aos.css"
import React, { useEffect } from "react"

const AOSProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    Aos.init({
      duration: 750,
      easing: "ease-in-out",
      offset: 120,
      once: true
    })
  })
  return <>{children}</>
}

export default AOSProvider
