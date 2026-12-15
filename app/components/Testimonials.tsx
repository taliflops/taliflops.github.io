import styles from "@/assets/styles/testimonials.module.scss"

const testimonials = [
  {
    text: `Tali has distinguished herself with a caliber of talent that is rare and commendable.
    With confidence and respect, I recommend Tali, firmly believing that any organization would stand to gain significantly from her distinguished contributions.`,
    name: 'Isak Bakken',
    role: 'Spotify'
  },
  {
    text: `Tali is one of the smartest people I ever met. Her technical knowledge about frontend technology is incredible. She never loses the big picture in her mind, so that every decision what she makes has a real positive impact on every product she is working on.`,
    name: 'Marco Slusalek',
    role: 'UrlaubsPiraten'
  },
  {
    text: `She breathes innovation and is always seeking to do things in with thoroughness.
    I'm very glad to have seen Talita's fast growth as a developer, she shows so much passion and is always attuned to the new emerging technologies.`,
    name: 'Mateus Carniatto',
    role: 'Lenovo'
  },
]


const Testimonials = () => (
  <>
    <h3 className={styles.heading}>Hear from others.</h3>
    <div className={styles.testimonialsContainer}>
      {testimonials.map(({ name, text, role }, i) => (
        <div key={i} className={styles.testimonialArea}>
          <p className={styles.text}>{text}</p>
          <p className={styles.name}>{name}</p>
          <p className={styles.role}>{role}</p>
        </div>
      ))}
    </div>
  </>
)

export default Testimonials
