'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function ThemeToggle() {

  const { resolvedTheme, setTheme } = useTheme()

  return (
    <div className="flex flex-col justify-center lg:ml-3 cursor-pointer " onClick={() => {
      if(resolvedTheme == 'dark'){
        setTheme('light')
      } else {
        setTheme('dark')
      }
    }}>
      {
        resolvedTheme == 'dark' ? <Sun className=''/> : <Moon className=''/>
      }
    </div>
  )
}