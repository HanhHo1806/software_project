import React from 'react'
import MacDisplay from './Mac_display/index.jsx'
import VideoMacCarousel from './Mac_carousel/index.jsx'
import MacBookInformation from './Mac_Infor/index.jsx'

const Mac = () => {
  return (
    <div>
        <VideoMacCarousel/>
      <MacDisplay categoryId={2}/>
      <MacBookInformation/>
    </div>
  )
}

export default Mac
