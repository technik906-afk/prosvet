import Image from 'next/image'
import { BUSINESS_HOURS_FULL, CONTACTS } from '../lib/siteConfig'
import styles from './Contacts.module.css'

export default function Contacts() {
  return (
    <section id="contacts" className={styles.contacts}>
      <div className={styles.text}>
        <p className={styles.label}>Контакты</p>
        <h2 className={styles.title}>Приходите в гости</h2>

        <div className={styles.infoBlock}>
          <div className={styles.infoItem}>
            <span className={styles.infoTitle}>Адрес</span>
            <span className={styles.infoValue}>
              {CONTACTS.address.map((line, i) => (
                <span key={i}>{line}{i < CONTACTS.address.length - 1 && <br />}</span>
              ))}
            </span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoTitle}>Режим работы</span>
            <span className={styles.infoValue}>{BUSINESS_HOURS_FULL}</span>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoTitle}>Телефон</span>
            <a href={`tel:${CONTACTS.phone.replace(/\D/g, '')}`} className={styles.infoValue}>
              {CONTACTS.phone}
            </a>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoTitle}>Мы в социальных сетях</span>
            <span className={styles.infoValue}>
              {CONTACTS.social.map((s, i) => (
                <span key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  {i < CONTACTS.social.length - 1 && ' · '}
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.imageWrapper}>
        <Image
          src="/images/interior-menu.jpg"
          alt="Интерьер кофейни Просвет"
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
    </section>
  )
}
