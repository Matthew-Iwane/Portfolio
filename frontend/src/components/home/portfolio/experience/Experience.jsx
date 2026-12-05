// CSS
import "./module.Experience.css";

// Framer Motion
import { motion } from "framer-motion"

const ExperienceVariants = {
  initial:{
    opacity: 0,
    y: 24,
  },
  animate: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.025 * index,
      duration: 0.25,
      ease: "easeOut",
    }
  })
}

const Experience = ({ images }) => {
  return (
    <div className="experience-container">
      <div className="experience-cards-container">
        {images.map((img, id) => {
          const name = img.split('/').pop().split('.')[0];
          return (
            <motion.div
              className="experience-card chunky liftable"
              key={img}
              variants={ExperienceVariants}
              initial="initial"
              whileInView="animate"
              custom={id}
              viewport={{ once: true }}
            >
              <img
                src={img}
                alt={`${name} icon`}
                title={name}
                className="experience-img"
                loading="lazy"
                decoding="async"
                width="130"
                height="130"
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
