import React from 'react'
import { events } from '@/lib/constants'
import { EventItem } from '@/lib/constants'
import { notFound } from 'next/navigation'
import Image from 'next/image'

const Page = async ({params} : {params : Promise<{slug : string}>}) => {
    const {slug} = await params

    const event: EventItem | undefined = events.find(item => item.slug === slug)

  if (!event) {
    return notFound()
  }




  const EventDetailsItem = ({icon , alt , lable} : {icon : string; alt : string;  lable : string;}) => (
    <div className='flex flex-row justify-start  items-center gap-x-2'>
        <Image src={icon} alt={alt} width={17} height={17} className=''/>
        <p>{lable}</p>
    </div>
  )



const EventAgenda = ({ agendaItems }: { agendaItems: any }) => (
  <section className="agenda mt-6">
    <h2 className="font-schibsted-grotesk text-2xl font-bold">Agenda</h2>

    <ul className="flex flex-col gap-4">
      {agendaItems.map((item : any, index : any) => (
        <li key={index} className="">
          <p className="font-medium">{item.time}</p>
          <p className="font-semibold">{item.title}</p>
          <p className="text-sm text-gray-600">{item.description}</p>

          {item.speaker && (
            <p className="text-sm mt-1">Speaker: {item.speaker}</p>
          )}
        </li>
      ))}
    </ul>
  </section>
);




const EventTags = ({tags} : {tags : string[]}) =>(
    <div className='flex flex-row gap-1.5 flex-wrap'>
            {
                tags.map((tag)=>(
                    <div className='pill' key={tag}>
                        {tags}
                    </div>
                ))
            }
    </div>
)




  return (
    <section className='w-full container mx-auto px-4'>

        <div className='header '>
            <h1 className='mt-10 md:pb-3 max-xl:text-5xl max-lg:text-4xl max-md:text-3xl max-sm:text-2xl'>
                {event.title}
            </h1>
            <p className=' max-lg:text-xs max-md:mt-2 '>
                {event.overview}
            </p>
        </div>

        <div className='details'>
            {/* left side - event content */}
            <div className='content'>
                <Image alt={event.title} src={event.image} width={800} height={800} className='banner rounded-xl mt-10'/>

                <section className='flex flex-col gap-2 mt-2'>
                    <h2 className='font-schibsted-grotesk text-2xl font-bold'>Overview</h2>
                    <p>{event.overview}</p>
                </section>

                <section className='flex flex-col gap-2 mt-2'>
                    <h2>Event Details</h2>
                    <EventDetailsItem icon='/icons/calendar.svg' alt='calendar' lable={event.date}/>
                    <EventDetailsItem icon='/icons/clock.svg' alt='calendar' lable={event.time}/>
                    <EventDetailsItem icon='/icons/pin.svg' alt='calendar' lable={event.location}/>
                    <EventDetailsItem icon='/icons/mode.svg' alt='calendar' lable={event.details?.language || ''}/>
                    <EventDetailsItem icon='/icons/audience.svg' alt='calendar' lable={event.details?.category || ''}/>
                </section>
                
                <EventAgenda agendaItems={event.agenda} /> 

                <section className='flex flex-col gap-1.5 mt-6'>
                    <h2 className='font-schibsted-grotesk text-2xl font-bold'>
                        About the Organizer
                    </h2>
                    <p>{event.organizer?.name}</p>
                    <p>{event.organizer?.description}</p>
                    {/* <p>{event.organizer?.}</p>
                    <p>{event.organizer?.name}</p> */}
                </section>


                 


            </div>

            {/* right side - booking form */}
            <aside className='booking'>
                <p className='text-lg font-semibold'>booking event </p>
            </aside>

        </div>
    </section>
  )
}

export default Page
