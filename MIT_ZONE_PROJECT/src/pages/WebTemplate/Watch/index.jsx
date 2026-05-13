import React from 'react'
import WatchDisplay from './Watch_Display/index.jsx'
import VideoWatchCarousel from './Watch_Carousel/index.jsx'
import AppleWatchGuide from './Watch_Infor/index.jsx'

const Watch = () => {
  return (
    <div>
      <VideoWatchCarousel/>
      <WatchDisplay categoryId={4}/>
      <AppleWatchGuide/>
    </div>
  )
}

export default Watch
