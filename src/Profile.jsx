import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'

function Profile() {
    const [profile, setprofile] = useState(null)
    const [followers, setfollowers] = useState([])
    const [Unfollowed, setUnfollowed] = useState(0)

    useEffect(()=>{
        axios.get("http://localhost:4000/profile")
        .then(data=>{setprofile(data.data)})
        .catch(err => console.log(err))

        axios.get("http://localhost:4000/followers")
        .then(data=>{setfollowers(data.data)})
        .catch(err => console.log(err))
    },[Unfollowed])

    const handleUpdate = async()=>{
        axios.put("http://localhost:4000/profile",profile)
        .then(console.log("updated"))
        .catch(err => console.log(err))
    }
    const handleunfollow = async (id) => {
        axios.delete(`http://localhost:4000/followers/${id}`)
          .then(() => alert("Unfollowed"))
          .then(() => setUnfollowed(prev => !prev))
          .catch(err => console.log(err))
      }

    function handleChange(e){
        setprofile(prev=>({
            ...prev,
            [e.target.name]:e.target.value
        }))
    }
    

  return (
    <div className='m-5'>
        {profile ? (
            <div>
                <img src={profile.profile_pic} alt="profile" className='profile rounded-circle' />
                <h5>{profile.username}</h5>

                <input type="text" name='username' value={profile.username} className='form-control my-4' onChange={handleChange}/>

                <input type="text" name='profile_pic' value={profile.profile_pic} className='form-control' onChange={handleChange}  />

                <button className='btn btn-primary my-4' onClick={handleUpdate}>Update</button>
            </div>
        ):(
            <div>
                <p>Loading...</p>
            </div>

        )}
        <h2>Followers</h2>
        {followers.length > 0 ? (
                followers.map(follower=>(
                    <div key={follower.id}className='d-flex justify-content-between'>
                        <h5>{follower.username}</h5>
                        <button className='btn btn-secondary' onClick={()=>handleunfollow(follower.id)}>Un Follow</button>
                    </div>
                ))
        ):(
                <div>
                    <p>Loading</p>
                </div>
        )}

    </div>
  )
}

export default Profile