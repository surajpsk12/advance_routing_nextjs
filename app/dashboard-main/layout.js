import React from 'react'

function DashboardMainLayout({ children, feed, stats }) {
  return (
    <div>
      {children}
      <div className='flex gap-2'>
        <div className={'flex-1'}>
            {stats}
        </div>
        <div className={'flex-1'}>
            {feed}
        </div>
      </div>
    </div>
  )
}

export default DashboardMainLayout
