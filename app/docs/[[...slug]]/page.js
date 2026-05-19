import React from 'react'

async function Docs({params}) {
  const { slug } = await params;
  return (
    <div>
      <h2> welcome to docs </h2>
      {slug?.join('/')}
    </div>
  )
}

export default Docs
