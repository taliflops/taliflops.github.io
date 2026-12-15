import { Geist } from "next/font/google"
import Image from "next/image"
import selfie from '@/assets/images/selfie.png'
import styles from "@/assets/styles/welcome.module.scss"
import { Email, LinkedIn, Github } from '@/assets/images'

const Welcome = () => (
  <div className={styles.container}>
    <Image
      className={styles.avatar}
      alt="avatar"
      src={selfie}
    />
    <h1 className={styles.title}>Tali Escher</h1>
    <p className={styles.subtitle}>
      Product Engineer.
    </p>
    <p className={styles.location}>
      Stockholm, Sweden.
    </p>
  </div>
)

export default Welcome
