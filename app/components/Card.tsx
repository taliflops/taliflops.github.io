import { Geist } from 'next/font/google'
import styles from "@/assets/styles/card.module.scss"
import Image, { StaticImageData } from "next/image"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
})

const Card = ({
  title,
  subtitle,
  image,
  openModal,
}: {
  title: string
  subtitle: string
  image: StaticImageData
  openModal: () => void
}) => (
  <div
    className={styles.card}
    onClick={openModal}
  >
    <Image
      className={styles.image}
      alt={`${title} card`}
      src={image}
    />
    <h3 className={styles.title}>{title}</h3>
    <p className={`${geist.className} ${styles.subtitle}`}>{subtitle}</p>
  </div>
)

export default Card
