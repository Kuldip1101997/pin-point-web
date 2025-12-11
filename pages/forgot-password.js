import React, { useState } from 'react'
import { MdEmail } from 'react-icons/md'
import { userContext } from "./_app";
import { checkForEmptyKeys } from "@/services/InputsNullChecker";
import { RiLockPasswordFill } from 'react-icons/ri'
import { MdOutlineNavigateNext } from 'react-icons/md'
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai'
import { useRouter } from "next/router";
import { Api } from "@/services/service";

function forgotPassword(props) {
    const router = useRouter();
    const [userDetail, setUserDetail] = useState({
        email: "",
    });
    const [showPass, setShowPass] = useState(false);
    const [showConfPass, setShowConfPass] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formType, setFormType] = useState('forgot');
    const [token, setToken] = useState('forgot');

    const submit = () => {
        let { anyEmptyInputs } = checkForEmptyKeys({ email: userDetail.email });
        console.log(anyEmptyInputs);
        if (anyEmptyInputs.length > 0) {
            setSubmitted(true);
            return;
        }
        props.loader(true);
        const data = {
            email: userDetail.email.toLowerCase(),

        };
        Api("post", "pinpoint/sendOTP", data, router).then(
            (res) => {
                props.loader(false);

                if (res?.status) {
                    setSubmitted(false);
                    setFormType('otp')
                    setToken(res.data.token)

                } else {
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const otpVerify = () => {
        let { anyEmptyInputs } = checkForEmptyKeys({ otp: userDetail?.otp });
        console.log(anyEmptyInputs);
        if (anyEmptyInputs.length > 0) {
            setSubmitted(true);
            return;
        }
        props.loader(true);
        const data = {
            otp: userDetail.otp,
            token
        };
        Api("post", "pinpoint/verifyOTP", data, router).then(
            (res) => {
                props.loader(false);

                if (res?.status) {
                    setSubmitted(false);
                    setFormType('password')
                    setToken(res.data.token)

                } else {
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const changePassword = () => {
        let { anyEmptyInputs } = checkForEmptyKeys({ password: userDetail.password, confpassword: userDetail.confpassword });
        console.log(anyEmptyInputs);
        if (anyEmptyInputs.length > 0) {
            setSubmitted(true);
            return;
        }

        if (userDetail.password !== userDetail.confpassword) {
            props.toaster({ type: "error", message: 'Your confirm password is not match with your new password' });
            return;
        }

        props.loader(true);
        const data = {
            password: userDetail.password,
            token
        };

        Api("post", "pinpoint/changePassword", data, router).then(
            (res) => {
                props.loader(false);

                if (res?.status) {
                    props.toaster({ type: "success", message: res.data.message });
                    router.replace('/login')
                    setToken('')
                    setFormType('forgot')
                    setSubmitted(false);

                } else {
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };


    return (
        <div className="flex flex-col min-h-screen bg-custom-lightGrayA justify-center items-center ">
            <img
                className=" md:h-14 w-[80%] object-contain cursor-pointer my-10"
                src="/mainLogo-1.png"
            />
            <div className="border-2 rounded-3xl border-black md:p-10 p-5 sm:w-1.5 md:w-1/3  ">
                <p className="text-black text-center md:text-4xl text-2xl font-semibold mb-10">
                    {formType === 'forgot' ? 'Forgot Password' : formType === 'otp' ? 'OTP Verify' : 'Reset Password'}
                </p>
                {formType === 'forgot' && <div>
                    <div className="flex bg-white py-2 mt-4 rounded-md  md:h-14 sm:h-10 w-64 md:min-w-full border border-black">
                        <div className="flex md:mx-4 mx-2.5 justify-center md:h-10 sm:h-8 items-center ">
                            <div className="md:w-5 md:h-5 w-4 h-4 relative">
                                <MdEmail className='w-[20px] h-[20px] text-black' />
                            </div>
                        </div>
                        <input
                            placeholder="Your Email"
                            className="bg-white outline-none pl-2 text-black text-xs md:text-base border-l-2 border-black md:h-10 h-5 "
                            value={userDetail.email}
                            onChange={(text) => {
                                setUserDetail({ ...userDetail, email: text.target.value });
                            }}
                        />
                    </div>

                    {submitted && userDetail.email === "" && (
                        <p className="text-red-700 mt-1">Email is required</p>
                    )}
                </div>}
                {formType === 'otp' && <div>
                    <div className="flex bg-white py-2 mt-4 rounded-md  md:h-14 sm:h-10 min-w-full relative items-center w-64 md:min-w-full borde border  border-black">
                        <div className="flex md:mx-4 mx-2.5  justify-center md:h-10 sm:h-8 items-center ">
                            <div className="md:w-5 md:h-5 w-4 h-4 relative">
                                <RiLockPasswordFill className='w-[20px] h-[20px] text-black' />
                            </div>
                        </div>
                        <input
                            placeholder="OTP"
                            type={"text"}
                            className="bg-white outline-none pl-2 text-black text-xs md:text-base border-l-2 border-black md:h-10 h-5"
                            value={userDetail.otp}
                            onChange={(text) => {
                                setUserDetail({ ...userDetail, otp: text.target.value });
                            }}
                        />

                    </div>
                    {submitted && userDetail.otp === "" && (
                        <p className="text-red-700 mt-1">Password is required</p>
                    )}
                </div>}

                {formType === 'password' && <div>
                    <div className="flex bg-white py-2 mt-4 rounded-md  md:h-14 sm:h-10 min-w-full relative items-center w-64 md:min-w-full borde border  border-black">
                        <div className="flex md:mx-4 mx-2.5  justify-center md:h-10 sm:h-8 items-center ">
                            <div className="md:w-5 md:h-5 w-4 h-4 relative">
                                <RiLockPasswordFill className='w-[20px] h-[20px] text-black' />
                            </div>
                        </div>
                        <input
                            placeholder="New Password"
                            type={showPass ? "text" : "password"}
                            className="bg-white outline-none pl-2 text-black text-xs md:text-base border-l-2 border-black md:h-10 h-5"
                            value={userDetail.password}
                            onChange={(text) => {
                                setUserDetail({ ...userDetail, password: text.target.value });
                            }}
                        />
                        <div
                            className="absolute right-3 "
                            onClick={() => setShowPass(!showPass)}
                        >
                            <div className="md:w-5 md:h-3.5 w-3.5 h-2.5 relative">
                                {showPass ? < AiFillEye className="text-black w-[20px] h-[20px]" /> :
                                    <AiFillEyeInvisible className="text-black w-[20px] h-[20px]" />}
                            </div>
                        </div>
                    </div>
                    {submitted && userDetail.password === "" && (
                        <p className="text-red-700 mt-1">Password is required</p>
                    )}

                    <div className="flex bg-white py-2 mt-4 rounded-md  md:h-14 sm:h-10 min-w-full relative items-center w-64 md:min-w-full borde border  border-black">
                        <div className="flex md:mx-4 mx-2.5  justify-center md:h-10 sm:h-8 items-center ">
                            <div className="md:w-5 md:h-5 w-4 h-4 relative">
                                <RiLockPasswordFill className='w-[20px] h-[20px] text-black' />
                            </div>
                        </div>
                        <input
                            placeholder="Confirm Password"
                            type={showConfPass ? "text" : "password"}
                            className="bg-white outline-none pl-2 text-black text-xs md:text-base border-l-2 border-black md:h-10 h-5"
                            value={userDetail.confpassword}
                            onChange={(text) => {
                                setUserDetail({ ...userDetail, confpassword: text.target.value });
                            }}
                        />
                        <div
                            className="absolute right-3 "
                            onClick={() => setShowConfPass(!showConfPass)}
                        >
                            <div className="md:w-5 md:h-3.5 w-3.5 h-2.5 relative">
                                {showConfPass ? < AiFillEye className="text-black w-[20px] h-[20px]" /> :
                                    <AiFillEyeInvisible className="text-black w-[20px] h-[20px]" />}
                            </div>
                        </div>
                    </div>
                    {submitted && userDetail.confpassword === "" && (
                        <p className="text-red-700 mt-1">Password is required</p>
                    )}
                </div>}
                <div className=" mt-10 grid grid-cols-2 gap-8">
                    <div className="items-start">
                        <p className="text-black text-left md:text-4xl text-2xl font-semibold ">
                            {formType === 'forgot' ? 'Send OTP' : formType === 'otp' ? 'Verify' : 'Submit'}
                        </p>
                    </div>
                    <div className="flex justify-end" onClick={() => {
                        if (formType === 'forgot') {
                            submit()
                        }

                        if (formType === 'otp') {
                            otpVerify()
                        }

                        if (formType === 'password') {
                            changePassword()
                        }

                    }}>
                        <div className="md:w-10 md:h-10 w-8 h-8 relative">
                            <div className="bg-black md:h-14 h-10  md:w-14 w-10 rounded-full flex justify-center items-center">
                                <MdOutlineNavigateNext className="text-white h-8 w-8 " />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default forgotPassword