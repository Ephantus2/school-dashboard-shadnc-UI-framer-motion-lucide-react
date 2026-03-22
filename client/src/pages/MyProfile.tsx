import React, { useEffect, useState } from 'react'
import api from '@/api'
import {motion} from "framer-motion"
import { Card, CardContent } from '@/components/ui/card'

type Userdata = {
    user?: string,
    course?: string,
    university?: string,
    level?: string,
    bio?: string
}


const MyProfile = () => {
    
    const [data, setData] = useState<Userdata>({});

    const getProfile = async (): Promise<Userdata> => {
        try{
            const response = await api.get<Userdata>("http://localhost:8000/profile/myprofile/")

            const data = response.data;
            setData(data)
            return data
        } catch (err: any){
           console.log(err)
           throw err;
        }
    }

    useEffect(() => {
      getProfile()
    }, [])
  return (
    <div>
        <motion.div
        initial={{opacity: 0, y: -20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5}}
        className='flex items-center justify-center'
        >
            <Card>
                <CardContent>
                    <h1>{data.user}</h1>
                    <p>{data.course}</p>
                    <p>{data.university}</p>
                    <p>{data.level}</p>
                    <p>{data.bio}</p>
                </CardContent>
            </Card>
        </motion.div>
    </div>
  )
}

export default MyProfile