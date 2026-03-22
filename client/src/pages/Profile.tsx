import { useState } from "react";
import axios from "axios"
import {auth} from "../firebase";
import {motion} from "framer-motion"
import { Link } from "react-router-dom";

const Profile = () => {
      const [course, setCourse] = useState("");
  const [university, setUniversity] = useState("");
  const [level, setLevel] = useState("");

  const updateProfile = async () => {
    try{
        const token = await auth.currentUser?.getIdToken();

        await axios.post(
            "http://localhost:8000/api/update-profile/",
            {
                course,
                university,
                level
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        alert("profile updated")
    } catch (error: any){
        console.log(error.message);
    }
  }

  return (
    <>
    <div>

      <h2>Update Profile</h2>

      <input
        placeholder="Course"
        onChange={(e) => setCourse(e.target.value)}
      />

      <input
        placeholder="University"
        onChange={(e) => setUniversity(e.target.value)}
      />

      <input
        placeholder="Level"
        onChange={(e) => setLevel(e.target.value)}
      />

      <button onClick={updateProfile}>
        Save Profile
      </button>

    </div>
    <div>
       <motion.div
        initial = {{opacity: 0, x: 20}}
        animate = {{opacity: 1, x: 0}}
        transition={{duration: 0.5}}
       >
         <h1>hello</h1>
         <button>
          <Link to="myprofile">Profile</Link>
         </button>
         <button>
          <Link to="dashboard">Dashboard</Link>
         </button>
       </motion.div>
    </div>
    </>
  )
}

export default Profile