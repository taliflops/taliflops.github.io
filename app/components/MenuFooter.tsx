import styles from 'styles/menu-footer.module.scss';
import { Home, Users, Record, Message } from '@/assets/icons';
import Image from 'next/image';
import avatar from 'assets/icons/avatar.png';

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
);

export default MenuFooter;
