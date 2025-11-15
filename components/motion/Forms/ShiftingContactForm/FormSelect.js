import { motion } from "framer-motion";
import styles from "./ShiftingContactForm.module.css";
import data from "./data.json";

const FormSelect = ({ selected, setSelected }) => {
  const BASE_TRANSITION = data.baseTransition;
  const isIndividual = selected === "individual";
  const isCompany = selected === "company";

  const individualButtonClass = isIndividual ? styles.selectButton_individual_active : styles.selectButton_inactive;

  const companyButtonClass = isCompany ? styles.selectButton_company_active : styles.selectButton_inactive;

  return (
    <div className={styles.selectWrapper}>
      <button
        className={`${styles.selectButton} ${individualButtonClass}`}
        onClick={() => setSelected("individual")}
      >
        <span className={styles.selectButtonText}>An individual</span>
        {isIndividual && (
          <motion.div
            transition={BASE_TRANSITION}
            layoutId='form-tab'
            className={styles.selectBackground}
          />
        )}
      </button>
      <button
        className={`${styles.selectButton} ${companyButtonClass}`}
        onClick={() => setSelected("company")}
      >
        <span className={styles.selectButtonText}>A company</span>
        {isCompany && (
          <motion.div
            transition={BASE_TRANSITION}
            layoutId='form-tab'
            className={styles.selectBackground}
          />
        )}
      </button>
    </div>
  );
};

export default FormSelect;
