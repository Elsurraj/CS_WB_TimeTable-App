import React from 'react'
import { Container, Row, Col } from 'reactstrap'
import { Link } from 'react-router-dom'

import '../../styles/footer.css'

const footerLinks = [
  { display: 'Home', url: '/' },
  { display: 'Timetable', url: '/timetable' },
  { display: 'About ATBU', url: '/about' },
  { display: 'Sign in', url: '/register' },
]

const Footer = () => {
    
    return (
        <footer className='footer'>
          <Container>
            <Row className="footer__main">
              <Col lg='5' md='6'>
                <div className="footer__brand">
                  <span className="footer__brand-icon"><i className='ri-pantone-line'></i></span>
                  <div><strong>ATBU</strong><small>Timetable Portal</small></div>
                </div>
                <p className="footer__description">A simple academic schedule portal for Computer Science students of Abubakar Tafawa Balewa University.</p>
              </Col>
              <Col lg='3' md='3' sm='6'>
                <h6>Explore</h6>
                <div className="footer__links">
                  {footerLinks.map((item) => <Link key={item.display} to={item.url}>{item.display}</Link>)}
                </div>
              </Col>
              <Col lg='4' md='3' sm='6'>
                <h6>University</h6>
                <p className="footer__contact"><i className="ri-map-pin-line"></i> Bauchi State, Nigeria</p>
                <p className="footer__contact"><i className="ri-mail-line"></i> atbu@gmail.com</p>
              </Col>
            </Row>
            <div className="footer__bottom">
              <p>&copy; {new Date().getFullYear()} ATBU Timetable System</p>
              <p>Faculty of Computing</p>
            </div>
          </Container>
        </footer>
    )
}

export default Footer
