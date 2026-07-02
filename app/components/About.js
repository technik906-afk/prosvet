import Image from 'next/image'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.text}>
        <p className={styles.label}>О нас</p>
        <h2 className={styles.title}>Когда наука встречает ремесло</h2>
        <div className={styles.body}>
          <p>
            Просвет — это место, где каждый день начинается с запаха свежего хлеба.
            Мы печём тартины, багеты, ржаной и пшеничный хлеб на живой закваске,
            а рядом — делаем кофе, которым не стыдно угостить.
          </p>
          <p>
            Наши кондитеры создают десерты и выпечку, которые меняются вместе
            с сезоном. Всё готовится здесь, своими руками, каждое утро.
          </p>
        </div>
        <div className={styles.hours}>
          <span>Мы открыты</span>
          <span>08:00 — 21:00</span>
        </div>
      </div>

      <div className={styles.imageWrapper}>
        <Image
          src="/images/counter.jpg"
          alt="Прилавок кофейни Просвет"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center top' }}
        />
      </div>
    </section>
  )
}
