import '../styles/globals.css';
import 'remixicon/fonts/remixicon.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Layout from "../src/components/Layout/Layout.jsx";
import Router from "next/router";
import { useEffect, useState } from "react";
import Loader from "../src/components/Loader/Loader.jsx";

function MyApp({ Component, pageProps }) {
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const handleStart = () => setLoader(true);
    const handleDone = () => setLoader(false);

    Router.events.on("routeChangeStart", handleStart);
    Router.events.on("routeChangeComplete", handleDone);
    Router.events.on("routeChangeError", handleDone);

    return () => {
      Router.events.off("routeChangeStart", handleStart);
      Router.events.off("routeChangeComplete", handleDone);
      Router.events.off("routeChangeError", handleDone);
    };
  }, []);
  

  return (
      <>

        { loader ? 
        
            <Loader/>  
            : 
           <div>
             {Component.standaloneLayout ? (
               <Component {...pageProps} />
             ) : (
               <Layout>
                 <Component {...pageProps} />
               </Layout>
             )}
           </div>

        }

      </>

      
      )
  
}

export default MyApp
