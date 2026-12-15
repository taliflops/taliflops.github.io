import Card from '@/components/Card'
import styles from "@/assets/styles/work.module.scss"
import { StaticImageData } from 'next/image'

const Work = ({ cards, setOpenIndex }: {
  cards: { title: string; subtitle: string; image: StaticImageData }[]
  setOpenIndex: (index: number) => void
}) => (
  <>
    <h3 className={styles.heading}>In Action.</h3>
    <div className={styles.container}>
      {cards.map(({ title, subtitle, image }, i) => (
        <Card
          openModal={() => setOpenIndex(i)}
          {...{ title, subtitle, image }}
          key={title + i}
        />
      ))}
    </div>
  </>
)
export default Work
