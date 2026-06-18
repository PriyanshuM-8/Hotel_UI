import React, { useRef } from 'react'
import './CSS/Room.css'
const Room = () => {

const rooms = [
    {
        id:1,
        title:"Double Room",
        price:"From $150 / Night",
        image:"/Images/1.jpg"
        
    },
    {
        id:2,
        title:"Delux Room",
        price:"From $190 / Night",
        image:"/Images/2.jpg"
    },
    {
        id:3,
        title:"Spurior Room",
        price:"From $240 / Night",
        image:"/Images/3.jpg"
    },
    {
        id:4,
        title:"Double Room",
        price:"From $150 / Night",
        image:"/Images/4.jpg"
    },
     {
        id:5,
        title:"Spurior Room",
        price:"From $240 / Night",
        image:"/Images/5.jpg"
    },

     {
        id:6,
        title:"Spurior Room",
        price:"From $240 / Night",
        image:"/Images/6.jpg"
    },
     {
        id:7,
        title:"Delux Room",
        price:"From $190 / Night",
        image:"/Images/7.jpg"
    },
     {
        id:8,
        title:"PPP Room",
        price:"From $390 / Night",
        image:"/Images/8.jpg"
    },
     {
        id:9,
        title:"Deluxaaaaa Room",
        price:"From $190 / Night",
        image:"/Images/9.jpg"
    },
]

// next work
 const Indicated = [
    {
      id: 1,
      image: "/Images/bathroom.png",
      tittle: "Large Bath Room",
      desc: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam."
    },
    {
      id: 2,
      image: "/Images/mobile.png",
      tittle: "High Speed Wifi",
      desc: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium."
    },
    {
      id: 3,
      image: "/Images/air-conditioner.png",
      tittle: "Air Condition",
      desc: "Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga."
    },
    {
      id: 4,
      image: "/Images/washing-machine.png",
      tittle: "Wahsing Machine",
      desc: "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus."
    },
  ]



const slideRef = useRef(null);
const scrollLeft=()=>{
    slideRef.current.scrollBy({
        left:-350,
        behavior:"smooth"
    })
}
const scrollRight=()=>{
slideRef.current.scrollBy({
        left:350,
        behavior:"smooth"
    })
}

  return (
    <div style={{marginTop:'30px'}}>
      <hr  style={{marginBottom:'30px'}}/>
        

       <div className="slide-wrapper">
        <p>Luxury experience</p>
        <h1>Our Rooms</h1>
  <button className='arrow left' onClick={scrollLeft}><i class="bi bi-arrow-left"></i></button>
    <div className="room-slider" ref={slideRef}>
        {rooms.map((room)=>(
            <div className="card" key={room.id}>
                <div className="image-box">
                    <img src={room.image} alt={room.title} />
                </div>
                <div className="card-content">
                    <span>{room.price}</span>
                    <h3>{room.title}</h3>
                </div>
            </div>
        ))}

    </div>

    <button className='arrow right' onClick={scrollRight}><i class="bi bi-arrow-right"></i></button>
   </div>

{/* next step */}

 <div className='icon-head' >
 <p>Luxury Hotel Experience</p>
 <h1>Main Facilities</h1>
 </div>
   <div className='room-icons'>
        {Indicated.map((indecat) => (
          <div className='icon-card' key={indecat.id}>
           <div className='content-room'>
             <img src={indecat.image} alt={indecat.tittle} />
            <h3>{indecat.tittle}</h3>
            <p>{indecat.desc}</p>
           </div>
            <div style={{borderLeft:'1px solid rgba(11, 10, 10, 0.3)', height:'250px'}}></div>
          </div>
        ))}

      </div>
       {/* next step */}
<div className='scroll-text'> Relax Enjoy Luxury Holiday Travel Discover Experience Relax Enjoy Luxury Holiday Travel </div>

<section className='Hero-2nd'>
<video  autoPlay muted loop src="/Video/SunSett.mp4" data-aos="zoom-in-down" ></video>
<div className='hero-name'>
  <p>Luxury Hotel Experience</p>
  <h1>Unique and Luxury Rooms <br/>
for your stay</h1>
</div>

</section>

    </div>



  )
}

export default Room
