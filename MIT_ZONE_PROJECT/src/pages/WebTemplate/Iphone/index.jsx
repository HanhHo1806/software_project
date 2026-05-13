import React from 'react'
import IphoneDisplay from './iphone_display'
import VideoIphoneCarousel from './iphone_video_carousel'
import IphoneArticle from './iphone_artical'

const Iphone = () => {
  return (
    <div>
      <VideoIphoneCarousel/>
      <IphoneDisplay categoryId={1}/>
      <IphoneArticle/>
    </div>
  )
}

export default Iphone
