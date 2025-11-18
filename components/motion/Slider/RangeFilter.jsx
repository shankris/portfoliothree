"use client";

import { useMemo, useState } from "react";
import styles from "./RangeFilter.module.css";
import products from "./RangeFilter.json";

/**
 * Snap points (discrete prices). Slider will only move to these.
 */
const SNAP_POINTS = [500, 1000, 1500, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 12000, 14000];

function formatRupees(n) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function RangeFilter() {
  const [minIndex, setMinIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(SNAP_POINTS.length - 1);

  // Build buckets: counts of products in each snap range
  const buckets = useMemo(() => {
    const arr = new Array(SNAP_POINTS.length).fill(0);
    products.forEach((p) => {
      let idx = SNAP_POINTS.findIndex((s, i) => {
        const next = SNAP_POINTS[i + 1];
        if (next === undefined) return p.price >= s;
        return p.price >= s && p.price < next;
      });
      if (idx === -1) idx = 0;
      arr[idx] += 1;
    });
    return arr;
  }, []);

  const maxBucketCount = Math.max(...buckets, 1);

  const handleMinChange = (e) => {
    const idx = Number(e.target.value);
    if (idx < maxIndex) setMinIndex(idx);
    else setMinIndex(maxIndex - 1);
  };

  const handleMaxChange = (e) => {
    const idx = Number(e.target.value);
    if (idx > minIndex) setMaxIndex(idx);
    else setMaxIndex(minIndex + 1);
  };

  const selectedMinPrice = SNAP_POINTS[minIndex];
  const selectedMaxPrice = SNAP_POINTS[maxIndex];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>Filter by price</h3>
        <div className={styles.selected}>
          <span className={styles.selectedLabel}>Min: {formatRupees(selectedMinPrice)}</span>
          <span className={styles.selectedLabel}>Max: {formatRupees(selectedMaxPrice)}</span>
        </div>
      </div>

      {/* BAR GRAPH */}
      <div
        className={styles.barGraph}
        aria-hidden
      >
        {buckets.map((count, i) => {
          const MAX_BAR_HEIGHT = 140; // max height of any bar
          const MIN_BAR_HEIGHT = 4; // min height
          const heightPx = Math.min(Math.max((count / maxBucketCount) * MAX_BAR_HEIGHT, MIN_BAR_HEIGHT), MAX_BAR_HEIGHT);

          const isActive = i >= minIndex && i <= maxIndex;
          const label = `${formatRupees(SNAP_POINTS[i])}${SNAP_POINTS[i + 1] ? `–${formatRupees(SNAP_POINTS[i + 1] - 1)}` : "+"}`;

          return (
            <div
              key={i}
              className={styles.barWrapper}
            >
              <div
                className={`${styles.bar} ${isActive ? styles.activeBar : styles.inactiveBar}`}
                style={{ height: `${heightPx}px` }}
                title={`${count} product${count === 1 ? "" : "s"} in ${label}`}
              />
              <div className={styles.barLabel}>{SNAP_POINTS[i] >= 1000 ? `${SNAP_POINTS[i] / 1000}k` : SNAP_POINTS[i]}</div>
            </div>
          );
        })}
      </div>

      {/* SLIDERS */}
      <div className={styles.sliderWrapper}>
        <input
          className={`${styles.slider} ${styles.minSlider}`}
          type='range'
          min={0}
          max={SNAP_POINTS.length - 1}
          step={1}
          value={minIndex}
          onChange={handleMinChange}
        />
        <input
          className={`${styles.slider} ${styles.maxSlider}`}
          type='range'
          min={0}
          max={SNAP_POINTS.length - 1}
          step={1}
          value={maxIndex}
          onChange={handleMaxChange}
        />

        <div
          className={styles.rangeTrack}
          style={{
            left: `${(minIndex / (SNAP_POINTS.length - 1)) * 100}%`,
            right: `${100 - (maxIndex / (SNAP_POINTS.length - 1)) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
