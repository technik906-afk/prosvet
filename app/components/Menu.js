import Image from 'next/image'
import styles from './Menu.module.css'

const items = [
  {
    category: 'Напитки',
    title: 'Кофе и авторские напитки',
    text: 'Эспрессо, фильтр, латте — и авторские сезонные напитки на травах, ягодах и цитрусах.',
    image: '/images/coffee-black.jpg',
    alt: 'Чёрный кофе',
  },
  {
    category: 'Выпечка',
    title: 'Кондитерские изделия',
    text: 'Пончики, тарталетки, круассаны и многое другое. Рецептуры меняются вместе с сезоном.',
    image: '/images/pastry-donuts.jpg',
    alt: 'Пончики с малиной',
  },
  {
    category: 'Еда',
    title: 'Блюда на каждый день',
    text: 'Завтраки, тосты на нашем хлебе, сезонные блюда с локальными продуктами.',
    image: '/images/food-hummus.jpg',
    alt: 'Хумус с лавашом',
  },
]

export default function Menu() {
  return (
    <section id="menu" className={styles.menu}>
      <div className={styles.header}>
        <p className={styles.label}>Меню</p>
        <h2 className={styles.title}>Что вас ждёт</h2>
      </div>

      <div className={styles.grid}>
        {items.map((item) => (
          <div key={item.title} className={styles.card}>
            <div className={styles.imageWrapper}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.cardBody}>
              <p className={styles.category}>{item.category}</p>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.cta}>
        <a href="/menu" className={styles.ctaLink}>Полное меню →</a>
      </div>
    </section>
  )
}
