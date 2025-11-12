import { useEffect, useRef } from "react";
import styles from "./SlideInPanel.module.css";

export default function SlideInPanel({ isOpen, onClose, data }) {
  const panelRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onClose();
      }
    };

    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <div className={`${styles.cdPanel} ${styles.cdPanelFromRight} ${isOpen ? styles.cdPanelIsVisible : ""}`}>
      <div ref={panelRef}>
        <div className={styles.cdPanelHeader}>
          <h1>
            {data?.firstName || "Title Goes Here"} {data?.lastName || "Title Goes Here"}
          </h1>
          <a
            href='#'
            className={styles.cdPanelClose}
            onClick={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            Close
          </a>
        </div>

        <div className={styles.cdPanelContainer}>
          <div className={styles.cdPanelContent}>
            {data ? (
              <>
                <p>
                  <strong>{data.subtitle}</strong>
                  {data.experience}
                  {data.location}
                  {data.experience}
                </p>
                <p>{data.content}</p>
              </>
            ) : (
              <p>No content available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
