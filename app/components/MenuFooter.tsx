import styles from '@/assets/styles/menu-footer.module.scss'
import { Home, Users, Record, Message } from '@/assets/images'
import Image from 'next/image'
import avatar from '@/assets/images/avatar.png'

const MenuFooter = () => (
  <div className={styles.container}>
    <Home />
    <Users />
    <Record />
    <Message />
    <Image
      className={styles.profile}
      alt="Profile"
      src={avatar}
    />
  </div>
)

export default MenuFooter
