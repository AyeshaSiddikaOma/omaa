import React from 'react'
import Banner from '../components/Banner'
import Logos from '../components/Logos'
import Deals from './../components/Deals';
import Shop from '../components/Shop';
import Blinder from '../components/Blinder';
import Feature from '../components/Feature';
import Insta from '../components/Insta';
import Subscribe from '../components/Subscribe';
import Testymony from '../components/Testymony';
import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <>
    <Navbar/>
      <Banner />
      <Logos />
      <Deals/>
      <Shop/>
      <Blinder/>
      <Feature />
      <Insta />
      <Testymony/>
      <Subscribe />
    </>
  )
}

export default Home