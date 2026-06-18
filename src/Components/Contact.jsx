import React, { useState } from 'react'
import './CSS/Contact.css'
export default function Contact(){
    const [tab,setTab] =useState('contact')
  return (
    <>
        <div className="contact-wrapper">
            {/* left */}
            <div className="contact-left">
                <p className='tag1'>Luxury Hotel Experience</p>
                <h2>Address</h2>
                <p className='tag2'>Baker Street 567, Los Angeles 11023 <br /> California - US</p>
                <div className="info">
                  <i class="bi bi-telephone"></i>
                   <div className='phone'> 
                    <p className='phone-para'>Bookings</p>
                    <p>+91 8957645372</p>
                    </div>
                </div>
                <div className="info">
                  <i class="bi bi-envelope"></i>
                   <div className='phone'>
                     <p className='phone-para'>Questions</p>
                    <p>priyanshu@gmail.com</p>
                   </div>
                </div>

                <div className='icon-app'>
                   <i class="bi bi-instagram"></i>
                   <i class="bi bi-whatsapp"></i>
                   <i class="bi bi-facebook"></i>
                   <i class="bi bi-twitter-x"></i>
                </div>
            </div>



            {/* right */}

            <div className="contact-right">
                <div className="tabs">
                    <button className={tab ==="contact" ? "active" :""} onClick={()=>setTab('contact')}>Contact Us</button>
                    <button className={tab ==="availability" ? "active" :""} onClick={()=>setTab('availability')}>Availability Request</button>
                </div>
                {tab==="contact" ?<ContactForm/>:<AvailabiltyForm/>}
            </div>
        </div>
    </>

  )
}




function ContactForm(){
    return(<>
        <form className='contact-form'>
            <div className="conact-grid">
                <input type="text" placeholder='Name' />
                <input type="text" placeholder='Last name' />
                <input type="text" placeholder='Email' />
                <input type="text" placeholder='Telephone' />
            </div>
            <textarea placeholder='Message'></textarea>

            <div className="contact-bottom">
                <span>Are you human? 3+1=?</span>
                <button>Submit</button>
            </div>
        </form>
    
    </>)
}



function AvailabiltyForm() {
  const [num, setNum] = useState(0);
  const[num1,setNum2] = useState(0);
  const increase = () => {
    setNum(prev => prev + 1);
  };

  const decrease = () => {
    if (num > 0) {
      setNum(prev => prev - 1);
    }
  };

  return (
    <>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <div className="calender">Calender UI</div>

        <div className="conact-grid">
          <select>
            <option>Select Room</option>
            <option>Double Room</option>
            <option>Deluxe Room</option>
            <option>Superior Room</option>
            <option>Junior Room</option>
          </select>

          <div className="counter">
            adult {num}
            <button type="button" onClick={decrease}> - </button>
            <button type="button" onClick={increase}> + </button>
          </div>

          <div className="counter">Children
             {num}
            <button type="button" onClick={decrease}> - </button>
            <button type="button" onClick={increase}> + </button></div>

          <input type="text" placeholder="Name and Last name" />
          <input type="text" placeholder="Email" />
        </div>

        <div className="contact-bottom">
          <span>Are you human? 3+1=?</span>
          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  );
}