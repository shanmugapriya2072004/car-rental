import React from 'react'
import { Container, Row, Col, Form, FormGroup, Input } from 'reactstrap'
import { Link } from 'react-router-dom'
import Helmet from '../components/Helmet/Helmet'
import CommonSection from '../components/UI/CommonSection'
import '../styles/Contact.css'


const Contact = () => {
  const socialLinks=[
    {
      url:"#",
      icon: "ri-facebook-line",
    },
     {
      url:"#",
      icon: "ri-instagram-line",
    },
    {
      url:"#",
      icon: "ri-linkedin-line",
    },
    {
      url:"#",
      icon: "ri-twitter-line",
    },
    
]
  return (
    <Helmet title='contact'>
      <CommonSection title='contact'/>
      <section>
        <Container>
          <Row>
            <Col lg='7' md='7'>
            <h6 className='fw-bold mb-4'>Get In Touch</h6>
            <Form>
              <FormGroup className='contact_form'>
                <Input placeholder='YourName' type='text'/>
              </FormGroup>

              <FormGroup className='contact_form'>
                <Input placeholder='Email' type='Email'/>
              </FormGroup>
              <FormGroup className='contact_form'>
                <textarea rows='5' placeholder='Message' className='textarea'></textarea>
              </FormGroup>
              <button className='contact_btn' type='submit'>Send Message</button>
            </Form>
            </Col>
            <Col lg='5' md='5'>
            <div className='contact_info'>
              <h6 className='fw-bold '>Contact Information</h6>
              <p className='section_description mb-0'>123,zinaBazer,Sylet, Bangladesh</p>
              <div className='d-flex align-items-center gap-2'>
                <h6 className='fs-6 mb-0'>Phone:</h6>
                <p className='section_description mb-0'>+8610817636</p>
              </div>

               <div className='d-flex align-items-center gap-2'>
                <h6 className='mb-0 fs-6'>Email:</h6>
                <p className='section_description mb-0'>shanmugapriya2072004@gmail.com</p>
              </div>

              <h6 className='fw-bold mt-4'>Follow Us</h6>
              <div className='d-flex align-items-center gap-4 mt-3'>
                {
                  socialLinks.map((item, index)=>(
                    <Link to={item.url} key={index} className='soical_link-icon'><i className={item.icon}></i></Link>
                  ))
                }
              </div>
            </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
    
  )
}

export default Contact