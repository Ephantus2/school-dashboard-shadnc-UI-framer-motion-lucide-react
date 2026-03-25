import React from 'react'
import {GraduationCap, Presentation,  UserPen, TrendingUp, MessageCircleIcon, SettingsIcon, InfoIcon, NotebookPen, LayoutDashboard, LogOutIcon } from "lucide-react"
import {motion} from "framer-motion"


const Sidebar = () => {
const links = [
    {
        title: "Student",
        icon: <GraduationCap color='white' />
    },
    {
        title: "Classes",
        icon: <Presentation color='white' />
    },
    {
        title: "Records",
        icon: <UserPen color='white' />
    },
    {
        title: "Statistics",
        icon: <TrendingUp color='white' />
    },
    {
        title: "Messages",
        icon: <MessageCircleIcon color='white' />
    },
    {
        title: "Project",
        icon: <NotebookPen color='white' />
    },
    {
        title: "Setting",
        icon: <SettingsIcon color='white' />
    },
    {
        title: "Info",
        icon: <InfoIcon color='white'  />
    }
]

  return (
    <div className='bg-blue-950 max-w-60 h-full pt-3 px-2 border-box'>
        <h1 className='text-red-400 text-center text-3xl font-bold'>Directo<span className='text-white'>ry.</span></h1>
        <div className='bg-gradient-to-r from-red-400 to-red-300 flex gap-2 items-center px-4 py-1.5 rounded-2xl mt-3' >
            <LayoutDashboard color='white'/>
            <h1 className='text-white'>Dashboard</h1>
        </div>
        <div className='p-7'>
            {
                links.map((link, index) => (
                    <motion.div
                    initial={{y: 10}}
                    animate={{y: 0}}
                    transition={{delay: index * 0.1}}
                    >
                      <div
                      className='flex items-center justify-start gap-3 mt-5'>

                        <div>
                           {link.icon}
                        </div>
                        <div>
                           <h1 className='text-white text-start'>{link.title}</h1>
                        </div>
                      </div>
                    </motion.div>
                ))
            }
        </div>
        <div className='p-7 mt-12'>
            <div className='flex gap-3'>
                <LogOutIcon color='white' />
                <h1 className='text-white'>LogOut</h1>
            </div>
        </div>
    </div>
  )
}

export default Sidebar