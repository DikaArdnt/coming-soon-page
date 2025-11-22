"use client"

import { Bodoni_Moda, Bricolage_Grotesque } from "next/font/google";
const bricolageGrotesque = Bricolage_Grotesque({
  weight: "400",
  display: "swap",
  subsets: ["latin"],
});
const bodoniModa = Bodoni_Moda({
  weight: ["400"],
  display: "swap",
  subsets: ["latin"],
});

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import Floating, { FloatingElement } from "@/components/Floating";
import Balatro from "@/components/Balatro";

import "@/styles/global.scss";
import Image from "next/image";

const Home = () => {
  const subscribeRef = useRef(null);

  // START :: Subscribe button
  const [buttonState, setButtonState] = useState('idle')
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const isValidEmail = (email) => {
    return /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)
  }

  const buttonCopy = {
    idle: "Subscribe",
    loading: (
      <motion.div className="h-2 w-2 sm:h-4 sm:w-4 animate-spin rounded-full border-2 border-[var(--primary)] border-t-transparent mx-auto" />
    ),
    success: (
      <motion.div className="text-[var(--primary)] flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 14.5s1.5 0 3.5 3.5c0 0 5.559-9.167 10.5-11" color="currentColor"/></svg>
        <span>Done</span>
      </motion.div>
    ),
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (buttonState === "success") return
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address")
      return
    }

    setError("")
    setButtonState("loading")

    setTimeout(() => {
      setButtonState("success")
      console.log("Collected Email:", email)
    }, 1750)

    setTimeout(() => {
      // setButtonState("idle")
      setEmail("")
    }, 3500)
  };
  // END :: Subscribe button

  return (
    <main className={`main-content-5 ${bricolageGrotesque.className} w-full overflow-hidden`}>
      <div className="fixed h-screen w-screen pointer-events-none -z-10">
        <Balatro
          isRotate={true}
          mouseInteraction={false}
          pixelFilter={5000}
          color1="#ffffff"
          color2="#fafafa"
          color3="#eeeeee"
          spinAmount={0.1}
          spinRotation={0.1}
          // contrast={0.5}
          // lighting={1}
          // spinSpeed={-10}
        />
      </div>

      {/* header */}
      <motion.header
        initial={{ opacity: 0, translateY: -60 }}
        animate={{ opacity: 1, translateY: 0 }} 
        transition={{ duration: 0.3, delay: 1 }} 
        className="fixed w-full top-0 z-[5000] py-3 sm:py-5 px-5 bg-linear-to-t from-[var(--bg)]/0 to-[var(--bg)]/90 backdrop-blur-[1px] origin-top"
      >
        <div className="container mx-auto">
          <div className="flex flex-wrap md:justify-between items-center">
            <div className="md:w-1/3">
              <Link className="font-bold text-2xl" href="/" aria-label="Logo">Greyrat</Link>
            </div>
          </div>
        </div>
      </motion.header>

      {/* main-content */}
      <section className="relative max-w-[1410px] mx-auto h-screen max-h-[1000px] flex items-center justify-center">
        <motion.div
          className="z-50 text-center space-y-4 items-center flex flex-col px-6"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            type: "spring",
            visualDuration: 0.4,
            bounce: 0.3,
            delay: 0.05
          }}
        >
          <div className="text-4xl md:text-6xl leading-[1.2] mb-4 md:mb-6">
            <p>Greyrat Family</p>
            <p>
              <span className={`!italic uppercase text-3xl md:text-5xl ${bodoniModa.className}`}>Release</span> SOON
            </p>
          </div>
        </motion.div>

        <Floating sensitivity={-0.5} className="no-transform-mobile [&_img]:shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]">
          <FloatingElement depth={1.5} className="top-[12%] lg:top-[16%] start-3 lg:start-[10%]">
            <motion.div
              initial={{ scale: 0.5, y: -100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                visualDuration: 0.4,
                bounce: 0.3,
                delay: 0.3 + 0.2
              }}
            >
              <Image
                src="/images/01.jpg"
                alt="01"
                className="d-block w-16 lg:w-36 aspect-square object-cover hover:scale-110 duration-[1s] cursor-pointer transition-transform ease-[cubic-bezier(0.16,_1,_0.3,_1)] rounded-lg"
                height={100}
                width={100}
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={2} className="top-20 lg:top-[-5%] end-[-5%] lg:end-[13%]">
            <motion.div
              initial={{ scale: 0.5, y: -100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                visualDuration: 0.4,
                bounce: 0.3,
                delay: 0.3
              }}
            >
              <Image
                src="/images/06.jpg"
                alt="03"
                className="d-block w-26 lg:w-40 aspect-[4/5] object-cover hover:scale-110 duration-[1s] cursor-pointer transition-transform ease-[cubic-bezier(0.16,_1,_0.3,_1)] rounded-lg"
                height={100}
                width={100}
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={1.75} className="bottom-10 sm:bottom-25 start-[8%]">
            <motion.div
              initial={{ scale: 0.5, y: 100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                visualDuration: 0.4,
                bounce: 0.3,
                delay: 0.3 + 0.2
              }}
            >
              <Image
                src="/images/04.jpg"
                alt="04"
                className="d-block w-20 lg:w-36 aspect-[4/5] object-cover hover:scale-110 duration-[1s] cursor-pointer transition-transform ease-[cubic-bezier(0.16,_1,_0.3,_1)] rounded-lg"
                height={100}
                width={100}
              />
            </motion.div>
          </FloatingElement>
          <FloatingElement depth={2.5} className="bottom-0 lg:bottom-[-5%] start-[15%] hidden sm:block">
            <motion.div
              initial={{ scale: 0.5, y: 100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                visualDuration: 0.4,
                bounce: 0.3,
                delay: 0.3 + 0.35
              }}
            >
              <Image
                src="/images/03.jpg"
                alt="05"
                className="d-block w-26 lg:w-46 aspect-[8/10] object-cover hover:scale-110 duration-[1s] cursor-pointer transition-transform ease-[cubic-bezier(0.16,_1,_0.3,_1)] rounded-lg"
                height={100}
                width={100}
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={1} className="bottom-[-7%] start-[40%] lg:start-[45%]">
            <motion.div
              initial={{ scale: 0.5, y: 100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                visualDuration: 0.4,
                bounce: 0.3,
                delay: 0.3 + 0.2
              }}
            >
              <Image
                src="/images/07.jpg"
                alt="07"
                className="d-block w-20 lg:w-32 aspect-[8/10] object-cover hover:scale-110 duration-[1s] cursor-pointer transition-transform ease-[cubic-bezier(0.16,_1,_0.3,_1)] rounded-lg"
                height={100}
                width={100}
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={1.75} className="bottom-[5%] end-[17%] hidden sm:block">
            <motion.div
              initial={{ scale: 0.5, y: 100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                visualDuration: 0.4,
                bounce: 0.3,
                delay: 0.3 + 0.25
              }}
            >
              <Image
                src="/images/02.jpg"
                alt="08"
                className="d-block w-18 lg:w-28 aspect-square object-cover hover:scale-110 duration-[1s] cursor-pointer transition-transform ease-[cubic-bezier(0.16,_1,_0.3,_1)] rounded-lg"
                height={100}
                width={100}
              />
            </motion.div>
          </FloatingElement>
          <FloatingElement depth={2.5} className="bottom-10 md:bottom-[10%] end-[6%]">
            <motion.div
              initial={{ scale: 0.5, y: 100, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ 
                type: "spring",
                visualDuration: 0.4,
                bounce: 0.3,
                delay: 0.3 + 0.1
              }}
            >
              <Image
                src="/images/05.jpg"
                alt="06"
                className="d-block w-24 lg:w-42 aspect-[8/12] object-cover hover:scale-110 duration-[1s] cursor-pointer transition-transform ease-[cubic-bezier(0.16,_1,_0.3,_1)] rounded-lg"
                height={100}
                width={100}
              />
            </motion.div>
          </FloatingElement>
        </Floating>
      </section>

      <section
        className="pt-30 pb-16 px-6"
        style={{ background: "linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.05) 100%, rgba(255,255,255,0) 100%)" }}
      >
        <p className="text-xl sm:text-3xl mb-6 sm:mb-8 leading-snug max-w-[550px] mx-auto text-balance text-center">Join our newsletter to be the first to know when Greyrat launches.</p>

        <form ref={subscribeRef} onSubmit={handleSubmit} className="max-w-96 mx-auto border-2 border-transparent focus-within:border-[var(--primary)] rounded-[10px] group transition duration-200 shadow-2xl">
          <div className="flex items-center">
            <input
              className="peer text-sm sm:text-base bg-white text-black block w-full h-12 ps-4 focus:outline-none focus:bg-white focus:text-black transition duration-200 focus:placeholder:text-black/50 rounded-s-lg"
              type="email"
              name="email"
              id="email"
              placeholder="our@greyrat.me"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className="cursor-pointer text-sm sm:text-base bg-white text-black hover:text-[var(--primary)] peer-focus:text-[var(--primary)] px-5 flex-1 h-12 w-full transition duration-200 focus:outline-none focus:shadow-none relative after:absolute after:content-[''] after:h-4 after:w-px after:left-0 after:top-[calc(50%-8px)] after:bg-black/25 rounded-e-lg overflow-clip"
              type="submit"
              aria-label="Submit notify email"
              disabled={buttonState === "loading"}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  className="flex items-center gap-2"
                  transition={{ type: "spring", duration: 0.3, bounce: 0 }}
                  initial={{ opacity: 0, y: -25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 25 }}
                  key={buttonState}
                >
                  {buttonCopy[buttonState]}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </form>
        {error && <p className="text-dark text-xs mt-2 text-center">{error}</p>}
      </section>

      {/* footer */}
      <footer className="px-8 py-8 mt-1">
        <div className="container mx-auto">
          <div className="flex md:flex-row flex-col justify-between items-center">
            <div className="md:w-1/2 text-center md:text-start order-2 md:order-1">
              <span className="text-sm text-balance inline-block">&copy; {new Date().getFullYear()} by Greyrat — Developed by <Link className="relative after:absolute after:content-[''] after:w-full after:h-[1px] after:bg-black after:transition-all after:duration-300 hover:after:w-0 after:left-0 hover:after:left-auto hover:after:right-0 after:bottom-0" href="https://dikaardnt.com" aria-label="Greyrat">Dika Ardnt.</Link></span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;