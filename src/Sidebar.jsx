import React from 'react'
import { useNavigate  } from 'react-router-dom'

function Sidebar() {

  const navigate = useNavigate()  
  return (
    <>
    
    <div className='d-flex flex-column gap-3 mx-3 position-fixed'>
    <img className='insta-text ' src="\src\assets\instagram_text.png" alt="nstagram" />
        <div><i className="bi bi-house-door-fill"></i>Home</div>
        <div><i className="bi bi-search"></i>Search</div>
        <div><i className="bi bi-compass"></i>Explore</div>
        <div><i className="bi bi-play-btn"></i>Reels</div>
        <div><i className="bi bi-chat-dots"></i>Message</div>
        <div><i className="bi bi-heart"></i>Notifications</div>
        <div><i className="bi bi-plus-square"></i>Create</div>
        <div style={{cursor:'pointer'}}  onClick={()=>navigate('/profile')}><i className="bi bi-person-circle"></i>Profile</div>
    </div>
    <div className='position-fixed bottom-0 d-flex flex-column gap-3 mx-3 mb-3'>
        <div><i className="bi bi-threads"></i>Threads</div>
        <div><i className="bi bi-three-dots"></i>More</div>
    </div>
    </>
  )

}

export default Sidebar