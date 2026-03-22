import React from 'react'
import Sidebar from './sidebar'
import RightSidebar from './rightSidebar'

const Dashboard = () => {
  return (
    <div className='flex justify-between'>
      <Sidebar />
      <RightSidebar />
    </div>
  )
}

export default Dashboard