import { AnimatePresence, motion } from "framer-motion";
import FormSelect from "./FormSelect";
import styles from "./ShiftingContactForm.module.css";
import data from "./data.json";

const Form = ({ selected, setSelected }) => {
  const BASE_TRANSITION = data.baseTransition;
  const isCompany = selected === "company";
  const formClass = isCompany ? styles.form_company : styles.form_individual;
  const inputClass = isCompany ? styles.input_company : styles.input_individual;
  const submitButtonClass = isCompany ? styles.submitButton_company : styles.submitButton_individual;

  // Calculated value for AnimatePresence to replace inline style
  const exitHeight = -104;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className={`${styles.form} ${formClass}`}
    >
      <h3 className={styles.formTitle}>Contact us</h3>

      {/* Name input */}
      <div className={styles.formGroup}>
        <p className={styles.formLabel}>Hi 👋! My name is...</p>
        <input
          type='text'
          placeholder='Your name...'
          className={`${styles.formInput} ${inputClass}`}
        />
      </div>

      {/* Company/individual toggle */}
      <div className={styles.formGroup}>
        <p className={styles.formLabel}>and I represent...</p>
        <FormSelect
          selected={selected}
          setSelected={setSelected}
        />
      </div>

      {/* Company name */}
      <AnimatePresence>
        {isCompany && (
          <motion.div
            initial={{
              marginTop: exitHeight,
              opacity: 0,
            }}
            animate={{
              marginTop: 0,
              opacity: 1,
            }}
            exit={{
              marginTop: exitHeight,
              opacity: 0,
            }}
            transition={BASE_TRANSITION}
            className={styles.formGroup}
          >
            <p className={styles.formLabel}>by the name of...</p>
            <input
              type='text'
              placeholder='Your company name...'
              className={`${styles.formInput} ${inputClass}`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info */}
      <div className={styles.formGroup}>
        <p className={styles.formLabel}>I'd love to ask about...</p>
        <textarea
          placeholder='Whatever your heart desires :)'
          className={`${styles.formInput} ${styles.formTextarea} ${inputClass}`}
        />
      </div>

      {/* Submit */}
      <motion.button
        whileHover={{
          scale: 1.01,
        }}
        whileTap={{
          scale: 0.99,
        }}
        type='submit'
        className={`${styles.submitButton} ${submitButtonClass}`}
      >
        Submit
      </motion.button>
    </form>
  );
};

export default Form;
