import Link from 'next/link'
import React from 'react'

function Dashboard() {
  return (
    <div>
      <h1>Welcome to the Dashboard!</h1>
      <Link href={"/dashboards/reports"} className="text-blue-500 hover:text-blue-700">
        Go to Reports
      </Link>
    </div>
  )
}

export default Dashboard
