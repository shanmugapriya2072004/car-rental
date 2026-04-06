import React from 'react'
import HeroSlider from '../components/UI/HeroSlider'
import Helmet from '../components/Helmet/Helmet'
import { Container,Row, Col } from 'reactstrap'
import FindCarForm from '../components/UI/FindCarForm'
import AboutSection from '../components/UI/AboutSection'
import ServicesList from '../components/UI/ServicesList'
import CarItem from '../components/UI/CarItem'
import carData from '../assets/data/carData'
import BecomeDriverSection from '../components/UI/BecomeDriverSection'
import Testnimonial from '../components/UI/Testnimonial'
import BlogList from '../components/UI/BlogList'

const Home = () => {
  return (
    <Helmet title='Home'>
      <section className='p-0 hero_slider-section'>
        <HeroSlider/>

        <div className='hero_form'>
          <Container>
            <Row className='form_row'>
              <Col lg='4' md='4'>
              <div className='find_cars-left'>
                <h2>Find Your best car here</h2>
              </div>
              </Col>
              <Col lg='8' md='8' sm='12'>
              <FindCarForm/>
              </Col>
            </Row>
          </Container>
        </div>
      </section>




      <AboutSection/>
      <section>
        <Container>
          <Row>
            <Col lg='12' className='mb-5 text-center'>
            <h6 className='section_subtitle'>See out</h6>
            <h2 className='section_title'>Popular Services</h2>
            </Col>
            <ServicesList/>
          </Row>
        </Container>
      </section>

            <section>
              <Container>
                <Row>
                  <Col lg='12' className='text-center mb-5'>
                  <h6 className='section_subtitle'>Come With</h6>
                  <h2 className='section_title'>Hot Offers</h2>
                  </Col>
                  {
                    carData.slice(0,6).map(item=>(
                      <CarItem item={item} key={item.id} />
                    ))
                  }
                </Row>
              </Container>
            </section>
            <BecomeDriverSection/>
            <section>
              <Container>
                <Row>
                  <Col lg='12' className='mb-4 text-center'>
                  <h6 className='section_subtitle'>Our client says</h6>
                  <h2 className='section_title'>Testimonials</h2>
                  </Col>
                  <Testnimonial/>
                </Row>
              </Container>
            </section>


            <section>
              <Container>
                <Row>
                  <Col lg='12' className='mb-5 text-center'>
                  <h6 className='section_subtitle'>Explore Our blogs</h6>
                  <h2 className='section_title'>Latest Blogs</h2>
                  </Col>
                  <BlogList />
                </Row>
              </Container>
            </section>












    </Helmet>



    

  )
}

export default Home