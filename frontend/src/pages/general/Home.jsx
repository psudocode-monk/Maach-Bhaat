import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ReelFeed from '../../components/ReelFeed'

const Home = () => {
  const [videos, setVideos] = useState([])

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", { withCredentials: true })
      .then(response => {
        setVideos(response.data.foodItems)
      })
      .catch(() => { /* noop */ })
  }, [])

  async function likeVideo(item) {
    const response = await axios.post(
      "http://localhost:3000/api/food/like",
      { foodId: item._id },
      { withCredentials: true }
    )

    setVideos(prev =>
      prev.map(v =>
        v._id === item._id
          ? { ...v, likeCount: response.data.like ? v.likeCount + 1 : v.likeCount - 1 }
          : v
      )
    )
  }

  async function saveVideo(item) {
    const response = await axios.post(
      "http://localhost:3000/api/food/save",
      { foodId: item._id },
      { withCredentials: true }
    )

    setVideos(prev =>
      prev.map(v =>
        v._id === item._id
          ? { ...v, savesCount: response.data.save ? v.savesCount + 1 : v.savesCount - 1 }
          : v
      )
    )
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center px-4 md:px-8 py-8">
      <h1 className="text-3xl md:text-4xl font-semibold mb-6 tracking-wide text-center">
        Explore Delicious Meals
      </h1>
      {videos.length === 0 ? (
        <p className="text-gray-500 text-lg md:text-xl mt-12">
          No videos available.
        </p>
      ) : (
        <div className="w-full max-w-4xl flex flex-col gap-6">
          <ReelFeed
            items={videos}
            onLike={likeVideo}
            onSave={saveVideo}
            className="rounded-lg shadow-md overflow-hidden"
          />
        </div>
      )}
    </div>
  )
}

export default Home
