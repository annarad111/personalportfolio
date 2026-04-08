import Image from "next/image";
import RoomScene from "@/components/Scene/RoomScene";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.container}>
    <RoomScene />
    </div>
  );
}
