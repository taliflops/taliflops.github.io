import styles from "@/assets/styles/contact.module.scss"
import { Email, LinkedIn, Github, ExternalLink } from '@/assets/images'

const links = [
  { ref: `mailto:hey@tali.dev`, Icon: <Email />, name: `Write me` },
  { ref: `https://github.com/taliflops`, Icon: <Github />, name: `taliflops` },
  { ref: `https://www.linkedin.com/in/taliescher/`, Icon: <LinkedIn />, name: `taliescher` },
]

const text = `Let's discuss the`

const Contact = () => (
  <>
    <h3 className={styles.heading}>{text}<br />impossible.</h3>
    <div className={styles.linksContainer}>
      {links.map(({ ref, name, Icon }, i) => (
        <a
          key={i}
          href={ref}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer">
          {Icon} {name} <ExternalLink />
        </a>
      ))}
    </div>
  </>
)

export default Contact
