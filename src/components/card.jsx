import React from 'react'




const Card = (props) => {
   
  
  return (
       <div className='parent'>
       <div className="card">
        <div className="top">
        <img src={props.brandLogo} alt="" />
          <button>save</button>
     </div>
       <div className="center">
        <h3>{props.companyName} <span>{props.datePosted}</span></h3>
        <h2>{props.post}</h2>
        <div>
          <h4>{props.tag1}</h4>
          <h4>{props.tag2}</h4>
        </div>
        </div>

<div className="bottom">
  <div>
    <div>
      <h2> ${props.pay}</h2>
        <button>Click Me</button>

    </div>
    </div>
  </div>
  </div>
    </div>
    
  )
}

export default Card
