import React, { useState } from 'react'
import { TextField, Button, } from '@mui/material'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

import toast, { Toaster } from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { CircularProgress } from 'react-loader-spinner';
import { IoEye } from "react-icons/io5";
import { BiSolidHide } from "react-icons/bi";


const Login = () => {
    const navigate = useNavigate()
    const auth = getAuth();

    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    let [emailerror, setEmailError] = useState("")
    let [passworderror, setPasswordError] = useState("")
    let [passwordformaterror, setPasswordFormatError] = useState("")
    let [loader, setLoader] = useState(false)
    let [showpasswordeye, setShowPasswordEye]=useState(false)

    let handleLogin = () => {
        if (!email) {
            setEmailError("Enter your eamil")
        }
        else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
            setEmailError("Enter valid email")


        }

        if (!password) {
            setPasswordError("Enter your password")
        }
        else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&^])[A-Za-z\d@.#$!%*?&]{8,16}$/.test(password)) {
            setPasswordFormatError("Please enter  password between 8 and 16 characters using  lowercase, uppercase, number and special character")
        }

        if (email && password) {
            setLoader(true)

            signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    toast.success("Login successfull")
                    setTimeout(() => {
                        navigate("/home")
                    }, 1000)


                })
                .catch((error) => {
                    const errorCode = error.code;

                    if (errorCode.includes("auth / Invalid - credential")) {
                        toast.error("Invalid-Credentila")
                    }
                })
                .finally(() => {
                    setLoader(false)
                })
        }

    }


    let handleEmail = (e) => {
        setEmail(e.target.value)
        setEmailError("")

    }
    let handlePassword = (e) => {
        setPassword(e.target.value)
        setPasswordError("")
        setPasswordFormatError("")

    }

    return (
        <section >
            <div className='flex justify-center items-center h-screen'>
                <div className='flex flex-col gap-y-5  bg-blue-300 w-200 py-20 px-10'>

                    <div className='relative'>
                        <TextField onChange={handleEmail} id="outlined-basic" label="Email" variant="outlined" fullWidth />
                        {emailerror
                            &&
                            <p className='text-red-500 text-xl absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2'>{emailerror}</p>
                        }

                    </div>
                    <div className='relative'>
                        <TextField onChange={handlePassword} id="outlined-basic" label="Password" variant="outlined" type={showpasswordeye?"text":"password"} fullWidth />
                        {passworderror
                            &&
                            <p className='text-red-500 text-xl absolute top-1/2 left-[50%]  -translate-y-1/2'>{passworderror}</p>
                        }
                        {
                            showpasswordeye
                                ?
                                <IoEye className='absolute top-1/2 right-5 -translate-x-1/2 -translate-y-1/2 text-xl' onClick={() => setShowPasswordEye(!showpasswordeye)} />
                                :
                                <BiSolidHide className='absolute top-1/2 right-5 -translate-x-1/2 -translate-y-1/2 text-xl' onClick={() => setShowPasswordEye(!showpasswordeye)} />
                        }

                    </div>
                    {
                        passwordformaterror
                        &&

                        <h2 className='text-center text-red-500'>{passwordformaterror}</h2>
                    }
                    {loader
                        ?
                        <div className='flex justify-center'>
                            <CircularProgress
                                height="80"
                                width="80"
                                color="#4fa94d"
                                ariaLabel="circular-progress-loading"
                                wrapperStyle={{}}
                                wrapperClass="wrapper-class"
                                visible={true}
                                strokeWidth={2}
                                animationDuration={1}
                            />
                        </div>

                        :
                        <Button onClick={handleLogin} variant="contained">Login</Button>
                    }

                    <p className='text-center text-xl'>Don't have an account? <Link to="/"><span className='font-semibold text-blue-500'>Sign Up</span></Link></p>
                </div>
                <Toaster />
            </div>




        </section>
    )
}

export default Login
