import React from 'react'
import Link from 'next/link'

function NotFoundPage() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 text-center'>
      <h1 className='text-9xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600 mb-4'>
        404
      </h1>
      <h2 className='text-3xl font-bold text-gray-800 mb-2'>Page Not Found</h2>
      <p className='text-lg text-gray-600 mb-8 max-w-md'>
        Oops! The page you are looking for doesnt exist or has been moved.
      </p>
      <Link 
        href="/" 
        className='px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg'
      >
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFoundPage
