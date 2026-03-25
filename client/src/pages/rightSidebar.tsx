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


const RightSidebar = () => {
    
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

  const getFiveDayRange = () => {
  const today = new Date();
  const days = [];

  for (let i = -2; i <= 2; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    days.push(d);
  }

  return days;
};

 const formatDayDate = (date: Date) => {
  return {
    day: date.toLocaleDateString("en-KE", { weekday: "short" }), // Mon
    date: date.getDate(), // 21
    full: date.toLocaleDateString("en-KE", {
      weekday: "short",
      day: "numeric",
      month: "short",
    }),
  };
};

const getFormattedFiveDays = () => {
  const days = getFiveDayRange();

  return days.map((date) => formatDayDate(date));
};

  return (
    <div>
    <div>
        <motion.div
        initial={{opacity: 0, y: -20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5}}
        className='flex items-center justify-center'
        >
            <Card className='bg-gray-100'>
                <CardContent>
                    <div>
                    <h1>{data.user}</h1>
                    <p>{data.course}</p>
                    <p>{data.university}</p>
                    <p>{data.level}</p>
                    <p>{data.bio}</p>
                    </div>
                    <div>
                      <h1>{`Today ${getFormattedFiveDays()[2].date} ${getFormattedFiveDays()[2].full.split(" ")[2]}`}</h1>
                    </div>
                    <div className='flex gap-3'>
                        {getFormattedFiveDays().map((day, index) => (
                          <motion.div
                          initial={{y: 10}}
                          animate={{y: 0}}
                          transition={{delay: index * 0.2}}
                          >
                            <div className={day.date === new Date().getDate() ? 'bg-blue-950 rounded-md p-2 text-white' : ''}>
                                <h1>{day.date}</h1>
                                <h1>{day.day}</h1>
                            </div>
                          </motion.div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    </div>
    </div>
  )
}

export default RightSidebar;