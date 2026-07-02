import Image from 'next/image'
import styles from './Gallery.module.css'

const photos = [
  { src: '/images/atmosphere-dog.jpg', alt: 'Уютная атмосфера кофейни' },
  { src: '/images/dessert-cups.jpg', alt: 'Десерты в стаканчиках' },
  { src: '/images/exterior-winter.jpg', alt: 'Кофейня Просвет зимой' },
  { src: '/images/drink-orange.jpg', alt: 'Авторский напиток' },
  { src: '/images/drink-matcha.jpg', alt: 'Матча с ягодами' },
  { src: '/images/interior-menu.jpg', alt: 'Интерьер и меню' },
]

export default function Gallery() {
  return (
    <section id="gallery" className={styles.gallery}>
      <div className={styles.header}>
        <p className={styles.label}>Галерея</p>
        <h2 className={styles.title}>Атмосфера</h2>
      </div>

      <div className={styles.grid}>
        {photos.map((photo) => (
          <div key={photo.src} className={styles.item}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
