'use client'
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'


interface props {
    title : string,
    image : string,
    slug : string,
    location : string,
    date : string,
    time : string,
}


const EventCard = ({title , image , slug , location , date , time} : props) => {
  return (
   <>
    <Link href={`/events/${slug}`}  id='event-card' className=''>
        <Image src={image} alt={title} width={410} height={300}  className='poster border-2  border-green-300  drop-shadow-[0_0_7px_#7bf1a8] '/>
        <div className='flex flex-row gap-2'>
          <Image src={'/icons/pin.svg'} alt='location' width={14} height={14}/>
          <p>{location}</p>
        </div>

        <p className='title'>{title}</p>

         <div className='datetime'>
            <div>
               <Image src={'/icons/calendar.svg'} alt='date' width={14} height={14}/>
                 <p>{date}</p>
            </div>
            <div>
               <Image src={'/icons/clock.svg'} alt='time' width={14} height={14}/>
                 <p>{time}</p>
            </div>
          </div>
    </Link>
   </>
  )
}

export default EventCard
