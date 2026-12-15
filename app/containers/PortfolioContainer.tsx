'use client'
import styles from '@/assets/styles/page.module.scss'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import Welcome from '@/components/Welcome'
import Work from '@/components/Work'

const sections = [
  { Component: <Welcome /> },
  { name: `Services`, Component: <Services /> },
  { name: `Work`, Component: <Work /> },
  { name: `Testimonials`, Component: <Testimonials /> },
  { name: `Let's Talk`, Component: <Contact /> },
  { Component: <Footer /> },
]

const PortfolioContainer = ({ slug }: { slug?: string }) => {

  return (
    <>
      <Header />
      {sections.map(({ name, Component }, i) => (
        <section key={i} className={styles.container}>
          {name && <h2 className={styles.sectionTitle}>{name}</h2>}
          {Component}
        </section>
      ))}
    </>
  )
}

export default PortfolioContainer
