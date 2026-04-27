import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div className='w-full flex justify-center items-center mt-10'>
        <h1 className='text-yellow-500 text-xl'>dashboard</h1>
        <Link href={'/dashboard/users'}>link to dashboard/users</Link>
    </div>
  )
}

export default page
