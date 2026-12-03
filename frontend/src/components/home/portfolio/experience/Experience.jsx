// CSS
import "./module.Experience.css";

// Framer Motion
import { motion } from "framer-motion"

const ExperienceVariants = {
  initial:{
    opacity: 0,
    y: 100,
  },
  animate: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index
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
              className="experience-card"
              key={img}
              variants={ExperienceVariants}
              initial="initial"
              whileInView="animate"
              custom={id}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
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
