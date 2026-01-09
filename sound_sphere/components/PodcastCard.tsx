import Image from 'next/image'
import React from 'react'

const PodcastCard = ({
  imgUrl, description , podcastId , title
}:{
  imgUrl: string,
  description: string,
  podcastId : number,
  title: string,
}) => {
  return (
    <div className="cursor-pointer">
      <figure className="flex flex-col gap-2">
          <Image src={imgUrl} alt={title} width={174} height={174} className='aspect-square h-fit w-full rounded-xl 2xl:size-[200px]' />
          <div className="flex flex-col">
           <h1 className="text-16 text-white-1 truncate font-bold">{title}</h1> 
           <h2 className ="text-12 text-white-4 font-normal truncate">{description}</h2>
          </div>
      </figure>
    </div>
  )
}

export default PodcastCard