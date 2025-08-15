import type React from "react";
import styles from "./VisorKeyLogger.module.css";

interface VisorKeyLoggerProps {
  pressedKeys: string[];
  isVisible: boolean;
  countShow?: number;
  separator?: string;
}

function VisorKeyLogger({
  pressedKeys,
  isVisible,
  countShow = 3,
  separator = " ",
}: VisorKeyLoggerProps) {
  const hidden: React.CSSProperties = {
    width: `${countShow + 10}ch`,
    height: `${countShow + 2}em`,
    display: "none",
  };

  const normal: React.CSSProperties = {
    width: `${countShow + 10}ch`,
    height: `${countShow + 2}em`,
    display: "inherit",
  };

  return (
    <div style={isVisible ? normal : hidden} className={`${styles.logger}`}>
      {pressedKeys.slice(-countShow).map((key, index, array) => (
        <span key={`${key}-${index}`}>
          {key}
          {index < array.length - 1 ? separator : ""}
        </span>
      ))}
    </div>
  );
}

export default VisorKeyLogger;
