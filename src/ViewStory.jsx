import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'

function ViewStory() {
  const { id, tot } = useParams()
  const [story, setStory] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const storyId = Number(id)
    const total = Number(tot)

    if (storyId > total || storyId <= 0) {
      navigate('/')
    } else {
      fetch(`http://localhost:4000/story/${storyId}`)
        .then(res => res.json())
        .then(data => setStory(data))
        .catch(err => console.log(err))
    }
  }, [id, tot, navigate])

  return (
    <div className="story-view-container d-flex justify-content-center align-items-center vh-100 position-relative bg-dark">
      {story ? (
        <>
          
          <div className="story-header d-flex align-items-center position-absolute top-0 start-0 p-3 w-100">
            <img
              className="rounded-circle me-2"
              src={story.user.profile_pic}
              alt="Profile"
              style={{ width: '40px', height: '40px', objectFit: 'cover' }}
            />
            <strong className="text-white">{story.user.username}</strong>
          </div>

          
          <button
            onClick={() => navigate('/')}
            className="position-absolute top-0 end-0 m-3 btn btn-sm btn-light rounded-circle"
            title="Close"
          >
            ×
          </button>

                    <div className="d-flex align-items-center">
            <Link to={`/story/${Number(id) - 1}/${tot}`}>
              <i className="bi bi-arrow-left-circle-fill arrow text-white fs-3 mx-3"></i>
            </Link>

            <img
              className="rounded shadow"
              src={story.image}
              alt="story"
              style={{ maxHeight: '90vh', maxWidth: '90vw' }}
            />

            <Link to={`/story/${Number(id) + 1}/${tot}`}>
              <i className="bi bi-arrow-right-circle-fill arrow text-white fs-3 mx-3"></i>
            </Link>
          </div>
        </>
      ) : (
        <div className="spinner"></div>
      )}
    </div>
  )
}

export default ViewStory
