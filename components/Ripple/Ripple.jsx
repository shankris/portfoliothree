"use client";
import { useEffect } from "react";
import styles from "./Ripple.module.css";

export default function Ripple({ color = "rgba(0, 0, 0, 0.2)" }) {
  useEffect(() => {
    const rippleElements = document.querySelectorAll(".ripple");

    const createRipple = (event) => {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement("span");

      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.background = color;
      ripple.className = styles.rippleEffect;

      target.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    };

    rippleElements.forEach((el) => {
      el.classList.add(styles.rippleContainer);
      el.addEventListener("click", createRipple);
    });

    // Cleanup on unmount
    return () => {
      rippleElements.forEach((el) => el.removeEventListener("click", createRipple));
    };
  }, [color]);

  return null;
}
