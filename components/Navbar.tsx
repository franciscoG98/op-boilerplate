'use client'

import React from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter, usePathname, routing } from '@/shared/i18n/routing'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const Navbar = () => {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations("navbar")

  const onSelectChange = (value: string) => {
    router.replace(pathname, { locale: value })
  }

  return (
    <nav className="w-full flex justify-between items-center p-4 fixed top-0 z-20 bg-white/15 backdrop-blur-md">
      <div>
        <h1 className="font-bold text-2xl">OP Boilerplate</h1>
      </div>

      <Select value={locale} onValueChange={onSelectChange}>
        <SelectTrigger className="w-24">
          <SelectValue placeholder={t("language")} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {routing.locales.map((loc) => (
              <SelectItem key={loc} value={loc}>
                {loc.toUpperCase()}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </nav>
  )
}

export default Navbar