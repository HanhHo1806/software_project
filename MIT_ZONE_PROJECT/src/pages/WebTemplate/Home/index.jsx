import React from 'react'
import HeroCarouselBanner from './Hero_Carousel_Banner'
import FlashSale from './Flash_sale'
import ListCategory from './List_Category'
import HomeIphoneCarousel from './Home_Iphone_carousel'
import HomeIpadCarousel from './Home_Ipad_carousel'
import HomneMacCarousel from './Home_Mac_Carousel'
import VideoHero from './video'
import HomeNew from './Home_news'
import HomeServiceIcon from './Home_Service_icon'
import Footer from '../_comnponent/footer'
import AllStore from './All_store'
import HomeWatchCarousel from './Home_Watch_carousel'
import HomeHeadphoneCarousel from './Home_Headphone_Carousel'
import HomeAcsessoriesCarousel from './Home_Accessories_Carousel'


const Home = () => {
  return (
    <div className='bg-[rgb(62,62,63)]'>

      <HeroCarouselBanner />
      <FlashSale />
      <ListCategory />
      <HomeIphoneCarousel />
      <HomeIpadCarousel />
      <HomneMacCarousel />
      <HomeWatchCarousel/>
      <HomeHeadphoneCarousel/>
      <HomeAcsessoriesCarousel/>
     <VideoHero/>
     <HomeNew/>
     <AllStore/>
     <HomeServiceIcon/>
    
    </div>
  )
}

export default Home
