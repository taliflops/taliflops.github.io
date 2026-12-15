'use client'
import { useEffect, useState } from 'react'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Modal from '@/components/Modal'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import Welcome from '@/components/Welcome'
import Work from '@/components/Work'
import ux_1 from '@/assets/images/ux_1.png'
import ux_2 from '@/assets/images/ux_2.png'
import engineering_1 from '@/assets/images/engineering_1.png'
import engineering_2 from '@/assets/images/engineering_2.png'
import styles from '@/assets/styles/page.module.scss'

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

const PortfolioContainer = ({ slug }: { slug?: string }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const isModalOpen = openIndex !== null

  const sections = [
    { Component: <Welcome /> },
    { name: `Services`, Component: <Services /> },
    { name: `Work`, Component: <Work cards={cards} setOpenIndex={setOpenIndex} /> },
    { name: `Testimonials`, Component: <Testimonials /> },
    { name: `Let's Talk`, Component: <Contact /> },
    { Component: <Footer /> },
  ]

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
      <Header />
      {sections.map(({ name, Component }, i) => (
        <section key={i} className={styles.container}>
          {name && <h2 className={styles.sectionTitle}>{name}</h2>}
          {Component}
        </section>
      ))}
      <Modal
        {...openCard}
        closeModal={() => setOpenIndex(null)}
      />
    </>
  )
}

export default PortfolioContainer
