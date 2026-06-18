import React, { useState } from 'react'
import './CSS/Activity.css'
const Activity = () => {


  const Activity1 = [
    {
         id:1,
         subTittle:"LOCAL ACTIVITIES",
         tittle:"Typical Food",
         desc:"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicab",
         image:"/Images/left-Gallery-Image.jpg",
    }

  ]
    const Activity2 = [
      
      {
          id:1,
          subTittle:"LOCAL ACTIVITIES",
          tittle:"Horse Ride",
          desc:"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo",
          image:" /Images/right-Gallery-image.jpg",
    }
    ]

     const data =[
        {
            title:"Tour Eiffel - Duration 60min",
            content:"Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et."
        },
        {
            title:"Louvre Musem - Duration 90min",
            content:"Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et."
        },
        {
            title:"Trocadero Tour - Duration 60min",
            content:"Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et."
        },
        {
            title:"Versailles Tour - Duration 120min",
            content:"Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et."
        },
    ]
    const [activeIndex,setActiveIndex] = useState(0)


    const toggleAccordions=(index)=>{
        setActiveIndex(activeIndex===index ? null:index)
    }



  return (
    <>
      <hr  style={{marginBottom:'5%'}}/>


          <div className='activity-Section'>
            {Activity1.map((activ)=>(
              <div className='left-card' key={activ.id}>
                <div className='activity-text1'>
                  <span>{activ.subTittle}</span>
                <h1>{activ.tittle}</h1>
                <p>{activ.desc}</p>
                </div>
                <img src={activ.image} alt="image" data-aos="fade-right"   />
              </div>
            ))}
            {Activity2.map((activ1)=>(
              <div className='right-card' key={activ1.id}>
                <div className="activity-text2">
                  <span>{activ1.subTittle}</span>
                  <h1>{activ1.tittle}</h1>
                  <p>{activ1.desc}</p>
                </div>
                <img src={activ1.image} alt="image" data-aos="fade-left" />
              </div>
            ))}
          </div>

        <div className="accordions-head">
          <p>Local Activities</p>
          <h1>Available Tours</h1>
        </div>


 <div className="accordions-container">
            {data.map((item,index)=>(
                <div className='accordions-item' key={index}>
                    <div className="accordions-header" onClick={()=>toggleAccordions(index)}>
                        <h3>{item.title}</h3>
                        <span className='icon'>
                            {activeIndex ===index ? "x" :"+"}
                        </span>
                    </div>
                    {activeIndex===index &&(
                        <div className="accordions-content">
                            <p>{item.content}</p>
                        </div>
                    )}


                </div>
            ))}
        </div>

    </>
  )
}

export default Activity
