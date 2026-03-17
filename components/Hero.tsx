import React from "react"
import { useTranslations } from "next-intl"
import Image from "next/image"

const Hero = () => {

  const t = useTranslations("hero")

  return (
    <div className="relative flex h-screen w-full items-center mx-auto flex-col sm:items-start border-2 z-1">
      <Image src="/hero_home.png" alt="Hero" fill className="flex h-calc([screen-80px]) w-full object-cover" />
    </div>
  )
}

export default Hero