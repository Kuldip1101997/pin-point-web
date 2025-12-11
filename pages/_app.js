// import '@/styles/globals.css'

// export default function App({ Component, pageProps }) {
//   return <Component {...pageProps} />
// }

import Layout from "@/components/Layout";
import Loader from "@/components/loader";
import Toaster from "@/components/toaster";
import { useEffect, useState, createContext } from "react";
import { useRouter } from "next/router";
import "../styles/globals.css";
import Navbar from "@/components/navbar";
// import Swal from "sweetalert2";

export const Context = createContext();
export const userContext = createContext();

function MyApp({ Component, pageProps }) {
  const [initial, setInitial] = useState({ label: "English", id: "en" });
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState({});
  const [pageURL, setPageURL] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [data, setData] = useState();
  const [toast, setToast] = useState({
    type: "",
    message: "",
  });

  const router = useRouter();

  useEffect(() => {
    setOpen(open);
  }, [open]);

  // useEffect(() => {
  //   setData(constant(initial?.id))
  // }, [initial])

  useEffect(() => {
    setToast(toast);
    if (!!toast.message) {
      setTimeout(() => {
        setToast({ type: "", message: "" });
      }, 5000);
    }
  }, [toast]);

  useEffect(() => {
    // router.replace("/home");
    // if (router.route === "/") {
    //   router.replace("/home");
    // }
    // const lag = localStorage.getItem("language");
    // if (lag) {
    //   setInitial(JSON.parse(lag));
    // }
    getUserDetail();
  }, []);

  const getUserDetail = () => {
    const user = localStorage.getItem("userDetail");
    if (!!user) {
      setUser(JSON.parse(user));
      router.replace("/");
      setIsReady(true);
    } else {
      if (router.route !== "/login" && router.route !== "/signup") {
        router.push("/login");
        setIsReady(true);
      }
    }
  };
  const displayToast = () => {
    // Swal.fire({
    //   position: "center",
    //   icon: toast.type,
    //   title: toast.message,
    //   showConfirmButton: true,
    // })
  };
  return (
    <userContext.Provider value={[user, setUser]}>
      <Context.Provider value={[initial, setInitial]}>
        <Loader open={open} />
        <div className="fixed right-5 bg-slate-50 top-28 shadow-xl min-w-max z-50">
          {!!toast.message && (
            <Toaster type={toast.type} message={toast.message} />
          )}
        </div>

        {/* {isReady && ( */}
        <Layout loader={setOpen} toaster={setToast} constant={data}>
          <Loader open={open} />
          <div className="fixed right-5 bg-slate-50 top-28  shadow-xl rounded-lg min-w-max z-50 border-custom-orange border">
            {!!toast.message &&
              //<Toaster type={toast.type} message={toast.message} />
              displayToast()}
          </div>
          <Component
            {...pageProps}
            loader={setOpen}
            toaster={setToast}
            language={initial}
            user={user}
          />
        </Layout>
        {/* )} */}
      </Context.Provider>
    </userContext.Provider>
  );
}

export default MyApp;
