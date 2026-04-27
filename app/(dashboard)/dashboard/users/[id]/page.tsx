import React from 'react'

const page = async ({params} : {params : Promise<{id : string}>}) => {
    const {id}  = await params
  return (
    <div className='w-full flex justify-center items-center h-screen text-xl font-bold text-yellow-400'>
       this is the page of user with id : {id}
    </div>
  )
}

export default page

