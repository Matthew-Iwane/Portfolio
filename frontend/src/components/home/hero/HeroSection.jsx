import programming from "../../../assets/programming.svg"

import { RxDoubleArrowDown } from "react-icons/rx";

import { FaLinkedinIn } from "react-icons/fa";
import { PiGithubLogoFill } from "react-icons/pi";
import { IoMdMail } from "react-icons/io";
import { PiHandWavingFill } from "react-icons/pi";

import "./module.HeroSection.css";
import "../../shared/module.Shared.css"

import { motion } from "framer-motion"

import gif from "../../../assets/gifs/dance.gif"
import { useCursorFollow } from "../../../hooks/useCursorFollow";

const HeroSection = () => {
  const cursor = useCursorFollow()

  return (
    <div className="hero-section">
      <div className="hero-container">
        <div className="heading-container">
          <div className="heading" ref={cursor.ref}>
            <h1 className="hero-header" onMouseMove={cursor.onMouseMove}>I&#8217;m <span >Matthew</span> <PiHandWavingFill aria-hidden="true" className="heading-icon hero-wave" /></h1>
            {cursor.active && (
              <img
                src={gif}
                alt=""
                id="dancing-marshmallow-gif"
                decoding="async"
              />
            )}
          </div>
          <div className="subheading">
            <p>
              I am a <span>Full Stack Developer</span> who has been coding and
              working professionally for <span>4 years</span>. I love
              building web apps and on my free time I also enjoy learning about {" "}
              <span>machine learning</span> concepts as well. Enjoy my personal
              portfolio!
            </p>

            <div className="social-links">
              <motion.a
                href="https://www.linkedin.com/in/matthew-iwane/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ translateY: "-10px" }}
              >
                <FaLinkedinIn />
              </motion.a>

              <motion.a
                href="https://github.com/Matthew-Iwane"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ translateY: "-10px" }}
              >
                <PiGithubLogoFill />
              </motion.a>

              <motion.a
                href="mailto:mattiwane.jobs@gmail.com"
                whileHover={{ translateY: "-10px" }}
              >
                <IoMdMail />
              </motion.a>
            </div>
          </div>
        </div>

        <motion.img 
          src={programming} 
          alt="image of a man sitting down programming" 
          className="hero-image" 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        />
      </div>

      <a href="#portfolio-section"><RxDoubleArrowDown className="arrow-down" /></a>
    </div>
  );
};

export default HeroSection;
