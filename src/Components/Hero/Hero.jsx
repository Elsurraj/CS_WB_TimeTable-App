import React from 'react'
import { Container, Row, Col} from 'reactstrap'
import {Link} from 'react-router-dom'
import HeroImg from '../../assest/images/hero.jpg'

import '../../styles/hero.css'

const Hero = () => {
    return (
       <section className='hero-section'>
        <Container>
         <Row>
          <Col lg='6' md='6' className='d-flex align-items-center'>
            <div className='hero__content'>
              <div className="hero__eyebrow"><span></span> ATBU Academic Planning</div>
              <h1 className='hero__title'>
                Your timetable,<br/><span className='color'>without the wait.</span>
              </h1>
              <p className='hero__subtitle'>
                Find the current Computer Science academic schedule for your level in a few simple steps.
              </p>

              <div className='hero__btns'>
                <Link className='primary__btn' to='/register'>Get your timetable <i className='ri-arrow-right-line'></i></Link>
                <Link className='secondary__btn' to='/about'>Learn about the portal</Link>
              </div>
              <div className="hero__proof">
                <div><strong>5</strong><span>Academic levels</span></div>
                <div><strong>2</strong><span>Semester schedules</span></div>
                <div><strong>1</strong><span>Simple portal</span></div>
              </div>
            </div>
          </Col>


          <Col lg='6' md='6'>
           <div className='hero__img'>
             <img src={HeroImg} alt='hero-img' className='w-100' />
             <div className="hero__floating-card">
               <span className="hero__floating-icon"><i className="ri-calendar-check-line"></i></span>
               <div><small>Fast access</small><strong>View schedule</strong></div>
             </div>
           </div>
          </Col>
         </Row>
        </Container>
       </section>
    )
}

export default Hero;
