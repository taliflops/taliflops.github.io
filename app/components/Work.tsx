import Card from '@/components/Card'
import ux_1 from '@/assets/images/ux_1.png'
import ux_2 from '@/assets/images/ux_2.png'
import engineering_1 from '@/assets/images/engineering_1.png'
import engineering_2 from '@/assets/images/engineering_2.png'
import { useEffect, useState } from 'react'
import Modal from '@/components/Modal'
import styles from "@/assets/styles/work.module.scss"

const cards = [
  {
    title: 'Lessons Board',
    subtitle: 'ux | ui design & engineering',
    image: engineering_2
  },
  {
    title: `Spotify's Playback`,
    subtitle: 'engineering',
    image: engineering_1
  },
  {
    title: 'Dashboard',
    subtitle: 'ux | ui design',
    image: ux_1
  },
  {
    title: 'Dashboard',
    subtitle: 'ux | ui design',
    image: ux_2
  }
]

const Work = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const isModalOpen = openIndex !== null

  useEffect(() => {
    if (!isModalOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const step = event.key === 'ArrowRight' ? 1 : -1
      setOpenIndex((index) =>
        index === null ? index : (index + step + cards.length) % cards.length
      )
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isModalOpen])

  const openCard = isModalOpen ? cards[openIndex] : null
  return (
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
      <Modal
        {...openCard}
        closeModal={() => setOpenIndex(null)}
      />
    </>
  )
}

export default Work
