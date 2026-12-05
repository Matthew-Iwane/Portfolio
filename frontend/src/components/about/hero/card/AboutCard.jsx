// React Imports
import { useState } from "react";

// CSS
import "./module.AboutCard.css";

// Framer Motion
import { motion } from "framer-motion";

const AboutCard = ({ question, answer }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    function handleClick() {
        setIsFlipped(!isFlipped);
    }

    return (
        <motion.button
            type="button"
            onClick={handleClick}
            className={`about-card chunky liftable pressable ${isFlipped ? "is-answer" : ""}`}
            aria-expanded={isFlipped}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ 
                layout: { duration: .2 }, 
                opacity: { duration: .25 } 
            }}
        >
            {isFlipped ? (
                <p className="answer">{answer}</p>
            ) : (
                <div>
                    <p className="question">{question}</p>
                    <span className="about-card-hint">Tap to reveal</span>
                </div>
            )}
        </motion.button>
    );
};

export default AboutCard;
