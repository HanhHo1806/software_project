import AccessoroiesDisplay from './Accessories_Display/indexs.jsx'
import VideoHeadphoneCarousel from '../Headphone/Headphone_Carousel/index.jsx'

const Accessories = () => {
  return (
    <div>
        <VideoHeadphoneCarousel/>
      <AccessoroiesDisplay categoryId={6}/>
    </div>
  )
}

export default Accessories
