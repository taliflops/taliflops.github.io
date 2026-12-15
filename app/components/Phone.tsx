'use client'
import { useRef, useEffect } from 'react'
import styles from '@/assets/styles/phone.module.scss'
// import Card from './Card';
import MenuFooter from './MenuFooter'
import { StaticImageData } from 'next/image'
// import personal from '@/assets/images/personal.png';

const Phone = ({ profile }: { profile: StaticImageData }) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.scrollTo({ top: 0, behavior: 'smooth' })
    const handleScroll = (e: WheelEvent) => {
      e.preventDefault()
      if (e.deltaY < 0) {
        el.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      el.scrollTo({ top: 650, behavior: 'smooth' })
    }

    el.addEventListener('wheel', handleScroll, { passive: false })
    return () => el.removeEventListener('wheel', handleScroll)
  }, [profile])

  return (
    <div
      ref={containerRef}
      className={styles.container}
    >
      {/* <Card image={profile || personal} /> */}
      <MenuFooter />
    </div>
  )
}

export default Phone
