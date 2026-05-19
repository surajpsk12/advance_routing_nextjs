import React from 'react'

async function PageReview({params}) {
  const {id, reviewid} = await params;

  return (
    <div>
      Product ID: {id}
      Review ID: {reviewid}
    </div>
  )
}

export default PageReview
