import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Ahana Online Collection brings fashion that speaks your language. Whether you're dressing for a moment or making one, our pieces are designed to feel just right—confident, comfortable, and completely you. Each collection is thoughtfully curated to blend contemporary trends with timeless style.</p>
          <p>At Ahana, we believe that fashion should be accessible, expressive, and effortlessly beautiful. From everyday essentials to standout pieces, our goal is to help you create a wardrobe that empowers and inspires.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>At Ahana Online Collection, our mission is to provide high-quality, trend-forward fashion that celebrates individuality and confidence. We are committed to creating a seamless shopping experience, offering curated collections that reflect both beauty and intention. Every piece tells a story—yours.</p>
        </div>

      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 '>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>At Ahana, quality is never compromised. Every item in our collection is carefully selected and inspected to meet the highest standards—because you deserve fashion that lasts, feels great, and looks even better.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 '>
          <b>Convenience:</b>
          <p className='text-gray-600'>We make shopping effortless. With an easy-to-navigate online store, secure checkout, and prompt delivery, Ahana ensures a seamless experience from browsing to unboxing.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 '>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Your satisfaction is our priority. Our friendly and responsive support team is here to assist you every step of the way—before, during, and after your purchase. We’re always just a message away.</p>
        </div>
      </div>
      <NewsletterBox />

    </div>
  )
}

export default About
