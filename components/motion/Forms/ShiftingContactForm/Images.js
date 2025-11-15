import { motion } from "framer-motion";
import styles from "./ShiftingContactForm.module.css";
import data from "./data.json";

const Images = ({ selected }) => {
  const BASE_TRANSITION = data.baseTransition;
  const individualImageStyle = {
    backgroundImage: `url(${data.individualImageUrl})`,
  };
  const companyImageStyle = {
    backgroundImage: `url(${data.companyImageUrl})`,
  };

  return (
    <div className={styles.imagesWrapper}>
      <motion.div
        initial={false}
        animate={{
          x: selected === "individual" ? "0%" : "100%",
        }}
        transition={BASE_TRANSITION}
        className={styles.imageSlide}
        style={individualImageStyle}
      />
      <motion.div
        initial={false}
        animate={{
          x: selected === "company" ? "0%" : "-100%",
        }}
        transition={BASE_TRANSITION}
        className={styles.imageSlide}
        style={companyImageStyle}
      />
    </div>
  );
};

export default Images;
