import { useEffect, useState, useCallback } from "react";
import styles from "./KeyLogger.module.css";
import VisorKeyLogger from "../VisorKeyLogger";

function KeyLogger() {
  const [keyPressed, setKeyPressed] = useState<string[]>([]);
  const [isActive, setIsActive] = useState<boolean>(false);

  const handlerKeyDown = useCallback((event: KeyboardEvent) => {
    setKeyPressed((prev) => {
      return [...prev, event.key];
    });
  }, []);

  function handlerVisibility() {
    setIsActive((prev) => !prev);
  }

  useEffect(() => {
    console.log("Componente KeyLogger montado");
  }, []);

  useEffect(() => {
    if (isActive) {
      document.addEventListener("keydown", handlerKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handlerKeyDown);
    };
  }, [isActive, handlerKeyDown]);

  useEffect(() => {
    if (keyPressed.length > 0) {
      console.log("El usuario oprimió una tecla:", keyPressed.at(-1));
    }
  }, [keyPressed]);

  return (
    <div className={styles.container}>
      <VisorKeyLogger
        countShow={10}
        separator="-"
        isVisible={isActive}
        pressedKeys={keyPressed}
      />
      <h2>
        KEY LOGGER VIVO:{" "}
        <button
          onClick={handlerVisibility}
          className={`${styles.inline} ${!isActive ? styles.green : styles.red}`}
        >
          {!isActive ? "ON" : "OFF"}
        </button>
      </h2>
    </div>
  );
}

export default KeyLogger;
