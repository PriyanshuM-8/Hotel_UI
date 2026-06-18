import React from 'react'
import './CSS/About.css'


const About = () => {
  const Indicated = [
    {
      id: 1,
      image: "/Images/reserved.png",
      tittle: "Private Parking",
      desc: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam."
    },
    {
      id: 2,
      image: "/Images/disabled.png",
      tittle: "Accessible",
      desc: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium."
    },
    {
      id: 3,
      image: "/Images/sitting-dog.png",
      tittle: "Per Friendly",
      desc: "Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga."
    },
    {
      id: 4,
      image: "/Images/patio.png",
      tittle: "Patio Dog",
      desc: "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus."
    },
  ]




  return (
    <>
      <div className='Main-div'>
        <div className='left-side'>
          <span id='font1'>ABOUT US</span> <br />
          <p id='font2'>Makes your self at <br /> home and enjoy a <br />
            unique Experience
          </p> <br />
          <p id='font3'>Vivamus volutpat eros pulvinar velit laoreet, sit amet egestas erat dignissim.</p> <br />
          <span id='font4'>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</span> <br /> <br /> <br /> <br />

          <span id='font5'>Priyanshu...the Owner</span>
        </div>
        <div className='right-side' >
          <img src="/Images/home_2.jpg" alt="back1" height={500} width={600} />
          <div className='font-image' data-aos="fade-up"  >
            <img src="/Images/home_1.jpg" alt="back1" height={295} width={295} />
          </div>
        </div>
      </div>

      <hr style={{ margin: '5% 0 5% 0' }} />

      <div className='about-icons'>
        {Indicated.map((indecat) => (
          <div className='icon-card' key={indecat.id}>
            <img src={indecat.image} alt={indecat.tittle} />
            <h3>{indecat.tittle}</h3>
            <p>{indecat.desc}</p>


          </div>
        ))}

      </div>

      <section className='testimonial-section'>
        <div className="testimonial-overlay">
          <h5>Testimonials</h5>
          <h1>What Clients Says</h1>

          <div className="testimonials-card">
              <img src="/Images/testimonial_1.jpg" alt="Testimonial" />
              <h4>Roberta <span style={{ fontWeight: '400' }}> <br /> 2 Nov</span> </h4>
            <div className='test-border'></div>
            <div><p>"Mea ad postea meliore fuisset. Timeam repudiare id eum, ex paulo dictas elaboraret sed, mel cu unum nostrud."!</p></div>
              </div>
          </div>
      </section>



    </>
  )
}

export default About
