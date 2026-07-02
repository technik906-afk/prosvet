import Image from 'next/image'
import styles from './Bakery.module.css'

export default function Bakery() {
  return (
    <section className={styles.bakery}>
      <div className={styles.imageWrapper}>
        <Image
          src="/images/bakery-display.jpg"
          alt="Прилавок с хлебом и выпечкой"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <p className={styles.label}>Пекарня</p>
        <h2 className={styles.title}>Хлеб на живой закваске</h2>
        <p className={styles.body}>
          Тартины, багеты, ржаной хлеб, круассаны и булочки —
          всё выпекается каждое утро из натуральных ингредиентов.
          Без консервантов, без компромиссов.
        </p>
      </div>
    </section>
  )
}
