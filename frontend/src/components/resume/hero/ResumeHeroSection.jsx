// CSS
import "./module.ResumeHeroSection.css"
import "../../shared/module.Shared.css"

// Framer Motion
import { motion } from "framer-motion"

// GIF
import look_gif from "../../../assets/gifs/look.gif"

// React Icons
import { FaLinkedinIn } from "react-icons/fa";
import { PiGithubLogoFill } from "react-icons/pi";
import { IoMdMail } from "react-icons/io";

// Hooks
import { useCursorFollow } from "../../../hooks/useCursorFollow";

// Images
import code_thinking from "../../../assets/code_thinking.svg"

const ResumeHeroSection = () => {
    const cursor = useCursorFollow()

    return (
        <div className="resume-hero-section">
            <div className="resume-hero-container">
                <div className="heading-container">
                    <div className="resume-heading" ref={cursor.ref} onMouseMove={cursor.onMouseMove}>
                        {cursor.active && (
                            <img
                                src={look_gif}
                                alt=""
                                id="thinking-emoji"
                                decoding="async"
                            />
                        )}
                        <h1>Resume & <span>Skills</span></h1>
                    </div>
                    <div className="resume-subheading">
                        <p>
                            This section provides more information regarding my qualifications as a developer.
                            Anything from my <span>resume</span>, to <span>social links</span>, to other <span>tech-related</span> things about me are provided below. Take a look!
                        </p>
                    </div>
                    <div className="social-links">
                        <a
                            aria-label="LinkedIn"
                            href="https://www.linkedin.com/in/matthew-iwane/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaLinkedinIn />
                        </a>

                        <a
                            aria-label="GitHub"
                            href="https://github.com/Matthew-Iwane"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <PiGithubLogoFill />
                        </a>
                        
                        <a
                            aria-label="Email"
                            href="mailto:mattiwane.jobs@gmail.com" 
                        >
                            <IoMdMail />
                        </a>
                    </div>
                </div>

                <motion.img
                    src={code_thinking}
                    alt="man sitting next to a big computer"
                    className="code-thinker-image"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                />
            </div>
        </div>
    )
}

export default ResumeHeroSection