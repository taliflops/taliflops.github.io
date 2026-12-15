import Image from 'next/image'
import PMImage from '@/assets/images/01-product-management.png'
import DesignImage from '@/assets/images/02-design.png'
import EngineeringImage from '@/assets/images/03-engineering.png'
import QAImage from '@/assets/images/04-quality-assurance.png'
import styles from "@/assets/styles/services.module.scss"

const services = [
  [
    {
      name: 'Product Management',
      image: PMImage,
      description: `We find the problem worth solving, measure it against user needs and business goals, and turn it into a prioritized roadmap with defined outcomes. From KPIs, to roadmaps and prioritization, we cover the ground for clear visibility of the outcomes of our plans.`,
      id: `01`
    },
    {
      name: 'Design',
      image: DesignImage,
      description: `The phase where we turn the intent into an experience. Research, interaction design and visual systems shape how users understand and move through the product, so our product becomes intuitive, accessible and consistent.`,
      id: `02`
    },
  ],
  [
    {
      name: 'Engineering',
      image: EngineeringImage,
      description: `We transform the experience into a working system. Handling architectural trade-offs, writing maintainable code and building infrastructure that stays performant, secure and scalable as demand grows.`,
      id: `03`
    },
    {
      name: 'Quality Assurance',
      image: QAImage,
      description: `It's how we hold all the process to a standard. It defines acceptance criteria, automates tests across units, integrations and end-to-end flows, and catch regressions before they reach production.`,
      id: `04`
    },
  ],
]

const Services = () => (
  <>
    <h3 className={styles.heading}>Targeted Areas.</h3>
    <div className={styles.container}>
      {services.map((group, i) => (
        <div key={i} className={styles.column}>
          {group.map(({ name, image, description, id }) => (
            <div key={name} className={styles.service}>
              <Image
                className={styles.image}
                alt={`${name} service description`}
                src={image}
              />
              <code>{id}</code>
              <div className={styles.text}>
                <h4>{name}</h4>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  </>
)

export default Services
