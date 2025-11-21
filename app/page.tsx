import SettingsPanelLauncher from "../components/features/settings-panel/SettingsPanelLauncher";
import styles from "../styles/HomePage.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <SettingsPanelLauncher />
    </main>
  );
}
