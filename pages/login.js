import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState, useContext } from "react";
import { Api } from "@/services/service";
import { userContext } from "./_app";
import { checkForEmptyKeys } from "@/services/InputsNullChecker";
import { RiLockPasswordFill } from 'react-icons/ri'
import { MdEmail } from 'react-icons/md'
import { MdOutlineNavigateNext } from 'react-icons/md'
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai'

export default function Home(props) {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [userDetail, setUserDetail] = useState({
    email: "",
    password: "",
  });
  const [user, setUser] = useContext(userContext);


  useEffect(() => {
    const user = localStorage.getItem("userDetail");
    if (!!user) {
      router.push("home");
    }
  }, [router]);

  const submit = () => {
    let { anyEmptyInputs } = checkForEmptyKeys(userDetail);
    console.log(anyEmptyInputs);
    if (anyEmptyInputs.length > 0) {
      setSubmitted(true);
      return;
    }
    props.loader(true);
    const data = {
      username: userDetail.email.toLowerCase(),
      password: userDetail.password,
    };
    Api("post", "login", data, router).then(
      (res) => {
        props.loader(false);

        if (res?.status) {
          if (res.data.type === "USER") {
            res.data.usertype = res?.data?.isOrganization
              ? "ORG"
              : res.data.type;
          } else {
            res.data.usertype = res.data.type;
          }
          localStorage.setItem("userDetail", JSON.stringify(res.data));
          localStorage.setItem("token", res.data.token);

          setUser(res.data);
          if (res.data?.id === "6450e9bef4d2cc08c2ec0431") {
            router.push("festaevent");
          } else {
            router.push("/");
          }
          setUserDetail({
            email: "",
            password: "",
          });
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
        src="/mainLogo-3.png"
      />
      <div className="border-2 rounded-3xl border-black md:p-10 p-5 sm:w-1.5 md:w-1/3  ">
        <p className="text-black text-center md:text-4xl text-2xl font-semibold mb-10">
          Welcome
        </p>
        <div className="flex bg-white py-2 mt-4 rounded-md  md:h-14 sm:h-10 w-64 md:min-w-full border border-black">
          <div className="flex md:mx-4 mx-2.5 justify-center md:h-10 sm:h-8 items-center ">
            <div className="md:w-5 md:h-5 w-4 h-4 relative">
              <MdEmail className='w-[20px] h-[20px] text-black' />
              {/* <Image
                src="/Email.png"
                width="20"
                height="20"
                alt="icon"
                layout="responsive"
              ></Image> */}
            </div>
          </div>
          <input
            placeholder="User Name"
            className="bg-white outline-none pl-2 text-black text-xs md:text-base border-l-2 border-black md:h-10 h-5 w-full"
            value={userDetail.email}
            onChange={(text) => {
              setUserDetail({ ...userDetail, email: text.target.value });
            }}
          />
        </div>
        {submitted && userDetail.email === "" && (
          <p className="text-red-700 mt-1">Email is required</p>
        )}
        {/* {submitted &&
          !checkEmail(userDetail.email) &&
          userDetail.email !== "" && (
            <p className="text-red-700 mt-1">Email is invalid</p>
          )} */}
        <div className="flex bg-white py-2 mt-4 rounded-md  md:h-14 sm:h-10 min-w-full relative items-center w-64 md:min-w-full borde border  border-black">
          <div className="flex md:mx-4 mx-2.5  justify-center md:h-10 sm:h-8 items-center ">
            <div className="md:w-5 md:h-5 w-4 h-4 relative">
              <RiLockPasswordFill className='w-[20px] h-[20px] text-black' />
              {/* <Image
                src="/lock.png"
                width="20"
                height="20"
                alt="icon"
                layout="responsive"
              ></Image> */}
            </div>
          </div>
          <input
            placeholder="Password"
            type={showPass ? "text" : "password"}
            className="bg-white outline-none pl-2 text-black text-xs md:text-base border-l-2 border-black md:h-10 h-5 w-[75%]"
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
              {/* <Image
                src={showPass ? "/eye.png" : "/eye-1.png"}
                width="20"
                height="15"
                alt="icon"
                layout="responsive"
              ></Image> */}
            </div>
          </div>
        </div>
        {submitted && userDetail.password === "" && (
          <p className="text-red-700 mt-1">Password is required</p>
        )}
        <p className="text-black text-base text-right py-1 cursor-pointer" onClick={() => router.push("/forgot-password")}>Forgot Password?</p>
        <div className=" mt-10 grid grid-cols-2 gap-8">
          <div className="items-start">
            <p className="text-black text-left md:text-4xl text-2xl font-semibold ">
              Sign in
            </p>
          </div>
          <div className="flex justify-end" onClick={submit}>
            <div className="md:w-10 md:h-10 w-8 h-8 relative">
              <div className="bg-black md:h-14 h-10  md:w-14 w-10 rounded-full flex justify-center items-center">
                <MdOutlineNavigateNext className="text-white h-8 w-8 " />
              </div>
              {/* <Image
                src="/next.png"
                width="40"
                height="40"
                alt="icon"
                layout="responsive"
              ></Image> */}
            </div>
          </div>
        </div>
        {/* <p className="text-white mt-5 text-center md:text-xl text-sm font-medium ">
          {"Don't have an Account ?"}{" "}
          <span
            className="text-red-700 cursor-pointer"
            onClick={() => router.push("signup")}
          >
            Sign up
          </span>
        </p> */}
      </div>
    </div>
  );
}
