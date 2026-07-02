import Image from 'next/image'
import { SITE_TAGLINE } from '../lib/siteConfig'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.imageWrapper}>
        <Image
          src="/images/exterior-summer.jpg"
          alt="Кофейня Просвет"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>{SITE_TAGLINE}</p>
        <h1 className={styles.title}>просвет</h1>
        <p className={styles.tagline}>Свежий хлеб, кофе и выпечка каждый день</p>
        <a href="/menu" className={styles.btn}>Смотреть меню</a>
      </div>

      <div className={styles.scrollHint}>
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
