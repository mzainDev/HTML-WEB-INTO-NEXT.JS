import React from 'react'
import AboutPage from './aboutheader/page'
import AboutTeamSection from './aboutteamsec/page'
import EnrollSection from './enrollsection/page'
import FunFactSection from './funfactsec/page'
import TestimonialSection from './abouttestimonial/page'

const About = () => {
  return (
    <div>
      <AboutPage/>
      <AboutTeamSection/> 
      <EnrollSection/>
      <FunFactSection/>
      <TestimonialSection/>
    </div>
  )
}

export default About