import React from 'react'

async function Page({params}) {
  const { id } = await params;
  return (
    <div>
       Page <div className='text-lg font-bold'>{id}</div>
    </div>
  )
}

export default Page