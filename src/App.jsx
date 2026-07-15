
import React, { useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Our from './components/Our'
import SelectedWork from './components/SelectedWork'
import ApproachSection from './components/ApproachSection'
import AboutSection from './components/AboutSection'
import TeamData from './components/TeamData'
import Testimonials from './components/Testimonials'
import ContactSection from './components/ContactSection'
import BlogSection from './components/BlogSection'
import Footer from './components/Footer'


const App = () => {

 



  return (
    <>

    
        <div>
          <Header />
          <Hero />

          <Services />


          <div className=' my-20 ' >
            <Our titile={"our team"} />
          </div>

          <SelectedWork />


          <div className=' my-20 ' >
            <Our titile={"our VALUES"} />
          </div>


          <ApproachSection />

          <AboutSection />


          <div className=' my-20 ' >
            <Our titile={"our team"} />
          </div>


          <TeamData />

          <Testimonials />

          <ContactSection />


          <div className=' my-20 ' >
            <Our titile={"BLOG"} />
          </div>

          <BlogSection />


          <Footer />

        </div>
    </>
  )
}

export default App
