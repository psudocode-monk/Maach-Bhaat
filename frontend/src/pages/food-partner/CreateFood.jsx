import React, { useEffect, useMemo, useRef, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'

const CreateFood = () => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [videoFile, setVideoFile] = useState(null)
  const [videoURL, setVideoURL] = useState('')
  const [fileError, setFileError] = useState('')
  const fileInputRef = useRef(null)

  const navigate = useNavigate()

  useEffect(() => {
    if (!videoFile) {
      setVideoURL('')
      return
    }
    const url = URL.createObjectURL(videoFile)
    setVideoURL(url)
    return () => URL.revokeObjectURL(url)
  }, [videoFile])

  const onFileChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) { setVideoFile(null); setFileError(''); return }
    if (!file.type.startsWith('video/')) { setFileError('Please select a valid video file.'); return }
    setFileError('')
    setVideoFile(file)
  }

  const onDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const file = e.dataTransfer?.files?.[0]
    if (!file) return
    if (!file.type.startsWith('video/')) { setFileError('Please drop a valid video file.'); return }
    setFileError('')
    setVideoFile(file)
  }

  const onDragOver = (e) => e.preventDefault()
  const openFileDialog = () => fileInputRef.current?.click()

  const onSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('name', name)
    formData.append('description', description)
    formData.append('mama', videoFile)

    const response = await axios.post("http://localhost:3000/api/food", formData, { withCredentials: true })
    console.log(response.data)
    navigate("/")
  }

  const isDisabled = useMemo(() => !name.trim() || !videoFile, [name, videoFile])

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl bg-zinc-900 rounded-2xl shadow-lg p-6 sm:p-8">
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-bold mb-2">Create Food</h1>
          <p className="text-gray-400 text-sm">Upload a short video, give it a name, and add a description.</p>
        </header>

        <form onSubmit={onSubmit} className="space-y-6">
          {/* Upload field */}
          <div className="space-y-2">
            <label htmlFor="foodVideo" className="block font-medium">Food Video</label>
            <input
              id="foodVideo"
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={onFileChange}
              className="hidden"
            />

            <div
              className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center cursor-pointer hover:border-gray-400 transition"
              role="button"
              tabIndex={0}
              onClick={openFileDialog}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFileDialog(); } }}
              onDrop={onDrop}
              onDragOver={onDragOver}
            >
              <svg className="mx-auto mb-2 text-gray-400" width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M10.8 3.2a1 1 0 0 1 .4-.08h1.6a1 1 0 0 1 1 1v1.6h1.6a1 1 0 0 1 1 1v1.6h1.6a1 1 0 0 1 1 1v7.2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6.4a1 1 0 0 1 1-1h1.6V3.2a1 1 0 0 1 1-1h1.6a1 1 0 0 1 .6.2z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M9 12.75v-1.5c0-.62.67-1 1.2-.68l4.24 2.45c.53.3.53 1.05 0 1.35L10.2 16.82c-.53.31-1.2-.06-1.2-.68v-1.5" fill="currentColor"/>
              </svg>
              <p className="text-sm"><strong className="text-white">Tap to upload</strong> or drag and drop</p>
              <p className="text-xs text-gray-500">MP4, WebM, MOV • Up to ~100MB</p>
            </div>

            {fileError && <p className="text-red-500 text-sm">{fileError}</p>}

            {videoFile && (
              <div className="flex items-center justify-between bg-zinc-800 px-3 py-2 rounded-lg text-sm">
                <span className="truncate">{videoFile.name} ({(videoFile.size / 1024 / 1024).toFixed(1)} MB)</span>
                <div className="flex gap-2">
                  <button type="button" className="text-blue-400 hover:underline" onClick={openFileDialog}>Change</button>
                  <button type="button" className="text-red-400 hover:underline" onClick={() => { setVideoFile(null); setFileError('') }}>Remove</button>
                </div>
              </div>
            )}
          </div>

          {videoURL && (
            <div className="rounded-lg overflow-hidden">
              <video className="w-full rounded-lg border border-gray-700" src={videoURL} controls playsInline preload="metadata" />
            </div>
          )}

          {/* Name */}
          <div className="space-y-2">
            <label htmlFor="foodName" className="block font-medium">Name</label>
            <input
              id="foodName"
              type="text"
              placeholder="e.g., Spicy Paneer Wrap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-3 py-2 bg-zinc-800 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label htmlFor="foodDesc" className="block font-medium">Description</label>
            <textarea
              id="foodDesc"
              rows={4}
              placeholder="Write a short description: ingredients, taste, spice level, etc."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-800 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              className={`px-5 py-2 rounded-lg font-semibold transition ${
                isDisabled ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-white text-black hover:bg-gray-200'
              }`}
              type="submit"
              disabled={isDisabled}
            >
              Save Food
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateFood
