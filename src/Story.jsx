import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Story() {
  
  const [stories, setstories] = useState([])
  const navigate = useNavigate()


  useEffect(()=>{
  fetch("http://localhost:4000/story")
  .then(response => response.json())
  .then(data => setstories(data))
  .catch((err)=>console.log(err))
},[])

  let tot =0;
  return (
    <div className='story d-flex' >
        <div className='d-none'>
        {tot = stories.length}
        </div>
        {stories.length > 0 ? (
          stories.map((story)=>(
            <div key={story.id} className='mx-1' onClick={()=>{navigate(`/story/${(story.id)}/${tot}`)}}>
              <div className='gradient-border'>
              <img className='Story-dp rounded-circle gradient-border' src={story.user.profile_pic} alt="dp" />
              </div>
             
              <p className='text-truncate'style={{width:'50px'}}>{story.user.username}</p>
            </div>
          ))

        ):(
          <p>loading</p>
        )}
    </div>
  )
}

export default Story