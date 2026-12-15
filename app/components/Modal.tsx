import styles from "@/assets/styles/modal.module.scss"
import Image from "next/image"
import { ModalContent } from "@/Types"
import { Close } from '@/assets/images'

const Modal = ({ closeModal, title, subtitle, image }: ModalContent) => (
  <>
    <div
      className={title ? styles.overlay : styles.hidden}
      onClick={closeModal}
    />
    <div className={title ? styles.modal : styles.hiddenModal}>
      <div
        className={styles.close}
        onClick={closeModal}
      >
        <Close />
      </div>
      <div className={styles.content}>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {image && (
        <Image
          className={styles.image}
          src={image}
          alt={title || ""}
        />
      )}
    </div>
  </>
)

export default Modal
