'use client'
import Phone from '@/components/Phone'
// import Welcome from '@/components/Welcome';
// import Card from '@/components/Card';
import styles from '@/assets/styles/page.module.scss'
import img1 from '@/assets/images/img1.png'
// import img2 from '@/assets/images/img2.png';
// import img3 from '@/assets/images/img3.png';
// import img4 from '@/assets/images/img4.png';
// import img5 from '@/assets/images/img5.png';
// import img6 from '@/assets/images/img6.png';
// import img7 from '@/assets/images/img7.png';
// import img8 from '@/assets/images/img8.png';
import personal from '@/assets/images/personal.png'
import official from '@/assets/images/official.png'
import nonfriend from '@/assets/images/nonfriend.png'
import friendly from '@/assets/images/friendly.png'
import { useEffect, useState } from 'react'
// import Modal from '@/components/Modal';
import { StaticImageData } from 'next/image'
// import { CardContent } from '@/Types';

// const mock = {
//   title: 'Lorem Ipsum',
//   subtitle:
//     'Vivamus luctus ex risus, quis aliquet velit egestas in. Phasellus semper mollis purus in sollicitudin. Vivamus luctus ex risus.'
// };
// const imgs = [
//   img1,
//   img2,
//   img3,
//   img4,
//   img5,
//   img6,
//   img7,
//   img8,
//   img1,
//   img2,
//   img3,
//   img4,
//   img5,
//   img6,
//   img7,
//   img8
// ];

const images: Record<string, StaticImageData> = {
  personal: personal,
  official: official,
  nonfriend: nonfriend,
  friendly: friendly
}

const DefaultContainer = ({ slug }: { slug?: string }) => {
  // const [isModalOpen, showModal] = useState<null | CardContent>(null);
  const [profile, setProfile] = useState<StaticImageData>(images.profile)

  return (
    <>
      <div className={styles.menu}>
        {Object.entries(images).map(([key, img]) => (
          <div
            key={key}
            onClick={() => setProfile(img)}
          >
            {key}
          </div>
        ))}
      </div>
      <Phone profile={profile} />
      {/* <Welcome subtitle={`What shall we ${slug || "learn"} today`} />
      <div className={styles.container}>
        {Array(16)
          .fill(mock)
          .map(({ title, subtitle, image }, i) => (
            <Card
              openModal={() =>
                showModal({
                  title,
                  subtitle,
                  image: imgs[i],
                  isStack: i % 2 === 0,
                  openModal: () => showModal(null),
                })
              }
              {...{ title, subtitle }}
              image={imgs[i]}
              isStack={i % 2 === 0}
              key={title + i}
            />
          ))}
      </div>
      <Modal
        {...isModalOpen}
        closeModal={() => showModal(null)}
      /> */}
    </>
  )
}

export default DefaultContainer
