import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Suggestions() {
  const [profile, setProfile] = useState(null)
  const [suggestions, setsuggestions] = useState([])

  useEffect(() => {
    fetch("http://localhost:4000/profile")
      .then(response => response.json())
      .then((data) => setProfile(data))
      .catch(err => { console.log(err) })

      fetch("http://localhost:4000/suggestions")
      .then(response => response.json())
      .then((data) => setsuggestions(data))
      .catch(err => { console.log(err) })
  }, [])

  const handleFollow = async(id,username)=>{
    axios.post("http://localhost:4000/followers",{"id":id,"username":username})
    .then(()=>alert("Followed"))
    .catch(err=>console.log(err))
}

  return (
    <div>
      { profile ? 
        <div className='d-flex my-2  align-items-center  suggestions w-75 m-4 align-self-center'>
          <img className='dp rounded-circle' src={profile.profile_pic} alt="Profile" />
          <h5>{profile.username}</h5>
          <p className='ms-auto text-primary'>Switch</p>
        </div>
       :
        <p>Loading profile...</p>
      }

      <div className='d-flex justify-content-between'>
        <p className='mx-4'>Suggestions for you</p>
        <b className=' mx-3'>See all</b>
      </div>

      
      {suggestions.length > 0 ? (
        <div>
          {suggestions.map((suggestion) => (
            <div key={suggestion.id} >
              <div className="d-flex mx-5 my-1">
                <img
                  className="dp rounded-circle"
                  src={suggestion.profile_pic}
                  alt="Profile"
                />
                <h5 className="ms-2">{suggestion.username}</h5>
                <a onClick={()=>{handleFollow(suggestion.id,suggestion.username)}} className='text-primary ms-auto'> Follow</a>
              </div>
              
            </div>
          ))}
        </div>
      ) : (
        <div>Loading ...</div>
      )}
      </div>
    
  )
}

export default Suggestions
