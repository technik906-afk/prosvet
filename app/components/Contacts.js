import Image from 'next/image'
import styles from './Contacts.module.css'

export default function Contacts() {
  return (
    <section id="contacts" className={styles.contacts}>
      <div className={styles.text}>
        <div>
          <p className={styles.label}>Контакты</p>
          <h2 className={styles.title}>Приходите в гости</h2>
        </div>

        <div className={styles.infoBlock}>
          <div className={styles.infoItem}>
            <span className={styles.infoTitle}>Адрес</span>
            <span className={styles.infoValue}>
              ул. Ленина, д. 1<br />
              Ваш город
            </span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoTitle}>Режим работы</span>
            <span className={styles.infoValue}>Ежедневно, 08:00 — 21:00</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoTitle}>Телефон</span>
            <span className={styles.infoValue}>+7 (000) 000-00-00</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoTitle}>Мы в социальных сетях</span>
            <span className={styles.infoValue}>ВКонтакте · Инстаграм</span>
          </div>
        </div>
      </div>

      <div className={styles.imageWrapper}>
        <Image
          src="/images/interior-menu.jpg"
          alt="Интерьер кофейни Просвет"
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
    </section>
  )
}
