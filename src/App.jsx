import React, { useEffect } from 'react'
import Header from './Components/Header'
import './App.css'
import Hero from './Components/Hero'
import About from './Components/About'
import Room from './Components/Room'
import Gallery from './Components/Gallery'
import Activity from './Components/Activity'
import Contact from './Components/Contact'
import Map from './Components/Map'
// aos import
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {

  useEffect(()=>{
    AOS.init({
      duration:600,
      once:false,

      
    });
  },[]);

  return (
    <div>
    
      <Header />
      <section id='home'>
        <Hero/>
      </section>
      <section id='about'>
        <About />
      </section>
      <section id='rooms'>
        <Room />
      </section>

<section id='gallery'>
<Gallery/>
</section>

<section id='activity'>
<Activity/>

</section>
<Contact/>
<Map/>


</div>    
  )
}

export default App
