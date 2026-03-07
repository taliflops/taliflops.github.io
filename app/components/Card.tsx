import styles from 'styles/card.module.scss';
import Image, { StaticImageData } from 'next/image';

const Card = ({ image }: { image: StaticImageData }) => (
  <div>
    <Image
      className={styles.image}
      alt={`card`}
      src={image}
    />
  </div>
);

export default Card;
