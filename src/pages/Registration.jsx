import React, { useState } from 'react'
import { TextField, Button } from '@mui/material'
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import toast, { Toaster } from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { IoEye } from "react-icons/io5";
import { BiSolidHide } from "react-icons/bi";
import { Discuss } from 'react-loader-spinner';



const Registration = () => {
    const navigate = useNavigate()
    const auth = getAuth();
    let [userName, setUserName] = useState("")
    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    let [confirmPassword, setConfirmPassword] = useState("")
    let [usernameerror, setUserNameError] = useState("")
    let [emailerror, setEmailError] = useState("")
    let [passworderror, setPasswordError] = useState("")
    let [confirmpassworderror, setConfirmPasswordError] = useState("")
    let [showpasswordeye, setShowPasswordEye] = useState(false)
    let [showconfirmpasswordeye, setShowConfirmPasswordEye] = useState(false)
    let [loader, setLoader] = useState(false)
    let [passwordformaterror, setPasswordFormatError] = useState("")
    let [neverpasswordmatch, setNeverPasswordMatch] = useState("")


    let handleSignup = () => {
        
        if (!userName) {
            setUserNameError("Enter your username")
           

        }
        if (!email) {
            setEmailError("Enter your email")
           


        }
        else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
            setEmailError("Enter valid email")
            

        }

        if (!password) {
            setPasswordError("Enter your password ")
           


        }
        if (!confirmPassword) {
            setConfirmPasswordError("Enter your confirmpassword")
           


        }
        if (password && confirmPassword) {

            if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&^])[A-Za-z\d@.#$!%*?&]{8,16}$/.test(password)) {
                setPasswordFormatError("Please enter  password between 8 and 16 characters using  lowercase, uppercase, number and special character")
              

            }
            else if (password !== confirmPassword) {
                setNeverPasswordMatch("password doesn't match")
              

            }
        }





        if (userName && email && password && confirmPassword) {

            setLoader(true)
            createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    toast.success("Registration successfull")

                    setTimeout(() => {
                        navigate("/login")
                    }, 1000)



                })
                .catch((error) => {
                    const errorCode = error.code;
                    console.log(error.code)
                    if (errorCode.includes("already")) {
                        toast.error("Account already in use")
                    }

                })

                .finally(() => {
                    setLoader(false)
                });



        }




    }
    let handleUserName = (e) => {
        setUserName(e.target.value)
        setUserNameError("")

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
    let handleConfirmPassword = (e) => {
        setConfirmPassword(e.target.value)
        setConfirmPasswordError("")
        setNeverPasswordMatch("")

    }

    return (
        <section >
            <div className='flex justify-center items-center h-screen'>
                <div className='flex flex-col gap-y-5  bg-blue-300 w-200 py-20 px-10 '>
                    <div className='relative '>

                        <TextField onChange={handleUserName} id="outlined-basic" label="Username" variant="outlined" fullWidth />
                        {usernameerror
                            &&
                            <p className='text-red-500 text-xl absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2'>{usernameerror}</p>
                        }
                    </div>
                    <div className='relative'>
                        <TextField onChange={handleEmail} id="outlined-basic" label="Email" variant="outlined" fullWidth />
                        {emailerror
                            &&
                            <p className='text-red-500 text-xl absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2'>{emailerror}</p>
                        }

                    </div>
                    <div className='relative'>
                        <TextField onChange={handlePassword} id="outlined-basic" label="Password" variant="outlined" type={showpasswordeye ? "text" : "password"} fullWidth />
                        {passworderror
                            &&
                            <p className='text-red-500 text-xl absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2'>{passworderror}</p>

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
                    <div className='relative'>
                        <TextField onChange={handleConfirmPassword} id="outlined-basic" label="Confirm Password" variant="outlined" type={showconfirmpasswordeye ? "text" : "password"} fullWidth />
                        {confirmpassworderror
                            &&
                            <p className='text-red-500 text-xl absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2'>{confirmpassworderror}</p>
                        }

                        {
                            showconfirmpasswordeye
                                ?
                                <IoEye className='absolute top-1/2 right-5 -translate-x-1/2 -translate-y-1/2 text-xl' onClick={() => setShowConfirmPasswordEye(!showconfirmpasswordeye)} />
                                :
                                <BiSolidHide className='absolute top-1/2 right-5 -translate-x-1/2 -translate-y-1/2 text-xl' onClick={() => setShowConfirmPasswordEye(!showconfirmpasswordeye)} />
                        }
                    </div>

                    {neverpasswordmatch
                       
                        &&

                        <h2 className='text-center text-red-500 text-xl'>{neverpasswordmatch}</h2>
                    }

                    {
                        loader
                            ?

                            <div className='flex justify-center'>
                                <Discuss
                                    visible={true}
                                    height="80"
                                    width="80"
                                    ariaLabel="discuss-loading"
                                    wrapperStyle={{}}
                                    wrapperClass="discuss-wrapper"
                                    color="#fff"
                                    backgroundColor="#F4442E" />
                            </div>
                            :
                            <Button onClick={handleSignup} variant="contained">Sign Up</Button>
                    }
                    <p className='text-center text-xl'>Already have an account? <Link to="/login"><span className='font-semibold text-blue-500'>Login</span></Link></p>
                </div>
            </div>
            <Toaster />





        </section>
    )
}

export default Registration
