import React from 'react'
import IPadInformation from './Ipad_Infor/index.jsx'
import IpadDisplay from './Ipad_Display/index.jsx'
import VideoIpadCarousel from './Ipad_Display/Ipad_Carousel/index.jsx'

const Ipad = () => {
  return (
    <div>
        <VideoIpadCarousel/>
        <IpadDisplay categoryId={3}/>
      <IPadInformation/>
    </div>
  )
}

export default Ipad
