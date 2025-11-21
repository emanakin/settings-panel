"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import SettingsPanel from "@/components/features/settings-panel/SettingsPanel";
import styles from "@/styles/SettingsPanelLauncher.module.css";

const ESCAPE_KEY = "Escape";

const SettingsPanelLauncher = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const openPanel = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    // Temporarily lock background scroll while the overlay is present.
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === ESCAPE_KEY) {
        closePanel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closePanel, isOpen]);

  const overlayClassName = useMemo(() => {
    return `${styles.overlay} ${isOpen ? styles.overlayOpen : ""}`;
  }, [isOpen]);

  const panelContainerClassName = useMemo(() => {
    return `${styles.panelContainer} ${
      isOpen ? styles.panelContainerOpen : ""
    }`;
  }, [isOpen]);

  return (
    <>
      <button className={styles.launchButton} onClick={openPanel} type="button">
        Open Settings Panel
      </button>

      <div className={overlayClassName} aria-hidden={!isOpen}>
        <button
          aria-label="Close settings panel"
          className={styles.backdrop}
          onClick={closePanel}
          type="button"
        />
        <div
          className={panelContainerClassName}
          role="dialog"
          aria-modal="true"
        >
          <SettingsPanel onClose={closePanel} />
        </div>
      </div>
    </>
  );
};

export default SettingsPanelLauncher;
