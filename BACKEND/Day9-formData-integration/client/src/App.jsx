import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'

// Teeno inputs ki same styling, ek hi jagah likhi hai
const inputClass =
  'w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'

const App = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = useForm()

  const images = watch('images') // selected files, preview dikhane ke liye

  const submitHandler = async (data) => {
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('email', data.email)

    for (const file of data.images) {
      formData.append('profilepics', file)
    }

    try {
      const res = await axios.post('http://localhost:3000/user/create', formData)
      console.log(res.data)
      reset()
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="w-full max-w-md space-y-5 rounded-2xl bg-white p-8 shadow-lg"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Profile</h1>
         <p className="mt-1 text-sm text-gray-500">
         Upload your details and pic
        </p>
        </div>

        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            className={inputClass}
            {...register('name', { required: true })}
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className={inputClass}
            {...register('email', { required: true })}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Profile Pictures
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            className="w-full cursor-pointer rounded-lg border border-dashed border-gray-300 p-3 text-sm text-gray-600 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-600 hover:file:bg-indigo-100"
            {...register('images', { required: true })}
          />

          {/* Selected images ka preview */}
          {images && images.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {Array.from(images).map((file) => (
                <img
                  key={file.name}
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="h-16 w-16 rounded-lg object-cover"
                />
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Uploading...' : 'Submit'}
        </button>
      </form>
    </div>
  )
}

export default App