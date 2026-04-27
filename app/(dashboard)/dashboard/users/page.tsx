import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className='w-full flex justify-center items-center mt-10'>
        <h1 className='text-yellow-500 text-xl'>dashboard/users</h1>
        <ul className='mt-10 text-white text-lg'>
            <li><Link href={'/dashboard/users/1'}>user 1</Link></li>
            <li><Link href={'/dashboard/users/2'}>user 2</Link></li>
            <li><Link href={'/dashboard/users/3'}>user 3</Link></li>
            <li><Link href={'/dashboard/users/4'}>user 4</Link></li>
        </ul>
    </div>
  )
}

export default page