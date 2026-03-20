'use client'

import { FC } from 'react'
import { ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}

interface Props {
  label: string
  variant?: 'primary' | 'secondary'
  classes?: string
  animate?: boolean
  delay?: number
}

const MotionButton: FC<Props> = ({ label, classes }) => {
  return (
    <button
      className={cn(
        'bg-white group relative h-auto w-auto cursor-pointer rounded-full border-2 border-gray-200 p-1 outline-none hover:border-blue-600 transition-colors',
        classes
      )}
    >
      <span
        className='absolute left-0 top-0 bottom-0 bg-blue-600 rounded-full w-0 group-hover:w-full transition-all duration-500 ease-out'
        aria-hidden='true'
      ></span>
      <div className='flex items-center gap-2 px-5 py-2.5 relative z-10'>
        <span className='button-text text-gray-900 group-hover:text-white text-sm font-semibold tracking-tight whitespace-nowrap duration-500'>
          {label}
        </span>
        <ArrowRight className='text-blue-600 group-hover:text-white size-4 transition-all duration-500 group-hover:translate-x-1' />
      </div>
    </button>
  )
}

export default MotionButton
