"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, Linkedin, Github, Dribbble, MapPin, Briefcase } from "lucide-react";
import styles from "./Drawer.module.css";

export default function Drawer({ isOpen, data, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => e.key === "Escape" && onClose?.();

    if (isOpen) {
      document.body.classList.add("drawerOpen");
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.classList.remove("drawerOpen");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !data) return null;

  const handleOverlayClick = (e) => e.target === e.currentTarget && onClose?.();

  const fullName = `${data.firstName || ""} ${data.lastName || ""}`.trim();

  return (
    <motion.div
      className={styles.overlay}
      onClick={handleOverlayClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className={styles.drawer}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label='Close'
        >
          <X size={22} />
        </button>

        <div className={styles.content}>
          {/* 🖼 Image */}
          {data.image && (
            <div className={styles.imageWrapper}>
              <img
                src={data.image}
                alt={`${fullName}'s profile picture`}
                className={styles.profileImage}
              />
            </div>
          )}

          {/* 🧑 Info */}
          <h2 className={styles.userName}>
            {data.firstName} <span className={styles.lastName}>{data.lastName}</span>
          </h2>
          <div className={styles.designation}>{data.subtitle}</div>

          {/* 📍 Location & Experience */}
          <div className={styles.metaGroup}>
            {data.location && (
              <div className={styles.metaItem}>
                <span className={styles.metaItemIcon}>
                  <MapPin size={22} />
                </span>
                <span>{data.location}</span>
              </div>
            )}
            {data.experience && (
              <div className={styles.metaItem}>
                <span className={styles.metaItemIcon}>
                  <Briefcase size={22} />
                </span>
                <span>{data.experience} experience</span>
              </div>
            )}
          </div>

          {/* 📝 Description */}
          {data.content && <p className={styles.description}>{data.content}</p>}

          {/* 🏷 Skills */}
          {data.skills && data.skills.length > 0 && (
            <ul className={styles.skillsList}>
              {data.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          )}

          {/* 🌐 Social Links */}
          {data.social && (
            <div className={styles.socialLinks}>
              {data.social.linkedin && (
                <a
                  href={data.social.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='LinkedIn'
                >
                  <Linkedin size={18} />
                </a>
              )}
              {data.social.github && (
                <a
                  href={data.social.github}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='GitHub'
                >
                  <Github size={18} />
                </a>
              )}
              {data.social.dribbble && (
                <a
                  href={data.social.dribbble}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='Dribbble'
                >
                  <Dribbble size={18} />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
