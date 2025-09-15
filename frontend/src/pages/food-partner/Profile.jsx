import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import axios from 'axios'

const Profile = () => {
  const { id } = useParams()
  const [profile, setProfile] = useState(null)
  const [videos, setVideos] = useState([])

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
      .then(response => {
        setProfile(response.data.foodPartner)
        setVideos(response.data.foodPartner.foodItems)
      })
  }, [id])

  return (
    <main className="min-h-screen bg-neutral-900 text-white px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            className="w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover ring-2 ring-white/20"
            src="https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0"
            alt="avatar"
          />

          <div>
            <h1
              className="text-2xl font-semibold text-white"
              title="Business name"
            >
              {profile?.name}
            </h1>
            <p
              className="text-sm text-neutral-400 mt-1"
              title="Address"
            >
              {profile?.address}
            </p>
          </div>
        </div>

        <div className="flex gap-8">
          <div className="text-center">
            <span className="block text-sm text-neutral-400">total meals</span>
            <span className="block text-lg font-medium text-white">
              {profile?.totalMeals}
            </span>
          </div>
          <div className="text-center">
            <span className="block text-sm text-neutral-400">customer served</span>
            <span className="block text-lg font-medium text-white">
              {profile?.customersServed}
            </span>
          </div>
        </div>
      </section>

      <hr className="my-6 border-neutral-700" />

      {/* Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {videos.map(v => (
          <div
            key={v.id}
            className="relative aspect-video rounded-lg overflow-hidden bg-neutral-800"
          >
            <video
              className="w-full h-full object-cover"
              src={v.video}
              muted
            ></video>
          </div>
        ))}
      </section>
    </main>
  )
}

export default Profile
