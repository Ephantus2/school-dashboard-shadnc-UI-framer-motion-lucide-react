import {auth} from "../firebase"
import { signInWithEmailAndPassword } from "firebase/auth"
import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"


type logData = {
  email: string,
  password: string
}

const Register = () => {
  const [loginData, setLoginData] = useState<logData>({
    email: "",
    password: ""
  })

  const navigate = useNavigate()

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
      setLoginData({...loginData, [e.target.name]: e.target.value})
  }

  const login = async (email: string, password: string) => {
    try {
      const userCredentials = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredentials.user.getIdToken();

      const res = await axios.post("http://localhost:8000/api/firebase-login/", {token: token});

      console.log(res.data);
      setTimeout(() => {
        navigate("/profile")
      }, 3000)
        }catch(err: any){
         console.log(err.message)
  }
  }
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    login(loginData.email, loginData.password)
  }

  return (
    <div className="bg-red-400 flex items-center justify-center">
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="username" onChange={handleLoginChange} name="email"/>
        <input type="password" placeholder="password"  onChange={handleLoginChange} name="password"/>
        <Button type="submit">Login</Button>
      </form>
    </div>
  )
}

export default Register