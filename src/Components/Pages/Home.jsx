import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import './Home.css';
// import { Swiper,SwiperSlide } from 'swiper/react';
// import { Autoplay } from 'swiper/modules';

const Home = () => {
  
  // const swiperOptionOne ={
  //   breakpoints: {
  //     0:{
  //       slidesPerView:1,
  //     },
  //     768:{
  //       slidesPerView:2,
  //     },
  //     1024:{
  //       slidesPerView:3,
  //     }
  //   },
  //   loop:true,
  // };
  return (
    <div className='home-container'>
      <h1>Welcome To Our Website</h1>
      <div className="swiper-container-wrapper">
        <h2 className="section-title">Hot Deals Today</h2>
      <Swiper
        spaceBetween={30}
        centeredSlides={false}
        slidesPerView={4}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
        >
        <SwiperSlide><img src="assets/English/english1.jpg " alt="The alchemist" /></SwiperSlide>
        <SwiperSlide><img src="assets/English/english2.jpg" alt="The power of now" /></SwiperSlide>
        <SwiperSlide><img src="assets/English/english3.jpg" alt="The monk who sold his ferrari" /></SwiperSlide>
        <SwiperSlide><img src="assets/English/english4.jpg" alt="The 5am club" /></SwiperSlide>
        <SwiperSlide><img src="assets/English/english5.jpg" alt="The subtle art of not giving a f*ck" /></SwiperSlide>
        <SwiperSlide><img src="assets/English/english6.jpg" alt="Atomic habits" /></SwiperSlide>
        <SwiperSlide><img src="assets/English/english7.jpg" alt="Rich dad poor dad" /></SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide>
      </Swiper> 
      </div>
      
      <div className="swiper-container-wrapper">
        <h2 className="section-title">Best selling Books</h2>
      <Swiper
        spaceBetween={30}
        slidesPerView={4}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
        >
        <SwiperSlide><img src="assets/Bangla/bangla.jpg" alt="Bangla Book 1" /></SwiperSlide>
        <SwiperSlide><img src="assets/Bangla/bangla2.jpg" alt="Bangla Book 2" /></SwiperSlide>
        <SwiperSlide><img src="assets/Bangla/bangla3.jpg" alt="Bangla Book 3" /></SwiperSlide>
        <SwiperSlide><img src="assets/Bangla/bangla4.jpg" alt="Bangla Book 4" /></SwiperSlide>
        <SwiperSlide><img src="assets/Bangla/bangla5.jpg" alt="Bangla Book 5" /></SwiperSlide>
        <SwiperSlide><img src="assets/Bangla/bangla6.jpg" alt="Bangla Book 6" /></SwiperSlide>
      </Swiper>
      </div>
      <div className="swiper-container-wrapper">
        <h2 className="section-title">Popular</h2>
        <Swiper
          spaceBetween={30}
          slidesPerView={4}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
          >
          
            <SwiperSlide><img src="assets/Arabic/arabic1.jpg" alt="Arabic Book 1" /></SwiperSlide>
            <SwiperSlide><img src="assets/Arabic/arabic2.jpg" alt="Arabic Book 2" /></SwiperSlide>
            <SwiperSlide><img src="assets/Arabic/arabic3.jpg" alt="Arabic Book 3" /></SwiperSlide>
            <SwiperSlide><img src="assets/Arabic/arabic4.jpg" alt="Arabic Book 4" /></SwiperSlide>
            <SwiperSlide><img src="assets/Arabic/arabic5.jpg" alt="Arabic Book 5" /></SwiperSlide>
            <SwiperSlide><img src="assets/Arabic/arabic6.jpg" alt="Arabic Book 6" /></SwiperSlide>
          </Swiper>
      </div>
      {/* <section className="home" id="home">
          <div className="row">
            <div className="content">
              <h3>Upto 55% offer</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, natus.</p>
              <a href="/#" className="btn">Shop now</a>
            </div>
            <div className="swiper">
              <Swiper modules={[Autoplay]}
                watchSlidesProgress={true}
                className="book-list" slidesPerView={3}
                {...swiperOptionOne}
                watchSlidePrograss={true}
                autoplay={{
                  delay:5500,
                  disableOnInterface:false,
                }}
                pagination={{
                  clickable: true,
                }}                
                >
                  <a href="/#" className='swiper-slide'>
                    <SwiperSlide><img src="assets/Bangla/bangla.jpg" alt="google.com" /></SwiperSlide>
                  </a>

                  <a href="/#" className='swiper-slide'>
                    <SwiperSlide><img src="assets/Bangla/bangla2.jpg" alt="" /></SwiperSlide>
                  </a>
                  <a href="/#" className='swiper-slide'>
                    <SwiperSlide><img src="assets/Bangla/bangla3.jpg" alt="" /></SwiperSlide>
                  </a>
                  <a href="/#" className='swiper-slide'>
                    <SwiperSlide><img src="assets/Bangla/bangla4.jpg" alt="" /></SwiperSlide>
                  </a>
                  <a href="/#" className='swiper-slide'>
                    <SwiperSlide><img src="assets/Bangla/bangla5.jpg" alt="" /></SwiperSlide>
                  </a>
                  <a href="/#" className='swiper-slide'>
                    <SwiperSlide><img src="assets/Bangla/bangla6.jpg" alt="" /></SwiperSlide>
                  </a>
                  
              </Swiper>
            </div>
          </div>
        </section> */}
    </div>
  )
}

export default Home;