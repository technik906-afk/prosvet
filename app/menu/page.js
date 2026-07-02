import Image from 'next/image'
import { SITE_TAGLINE } from '../lib/siteConfig'
import styles from './page.module.css'

export const metadata = {
  title: 'Меню — Просвет',
  description: 'Меню кофейни и пекарни Просвет: кофе, авторские напитки, выпечка, хлеб и блюда.',
}

const categories = [
  {
    id: 'coffee',
    name: 'Кофе',
    items: [
      { name: 'Эспрессо', desc: '30 / 60 мл', price: '120 / 150 ₽' },
      { name: 'Американо', desc: '200 мл', price: '150 ₽' },
      { name: 'Капучино', desc: '200 / 300 мл', price: '190 / 220 ₽' },
      { name: 'Латте', desc: '300 / 400 мл', price: '200 / 230 ₽' },
      { name: 'Флэт уайт', desc: '160 мл', price: '200 ₽' },
      { name: 'Фильтр', desc: 'фильтрованный кофе', price: '170 ₽' },
      { name: 'Раф', desc: '250 мл', price: '240 ₽' },
    ],
  },
  {
    id: 'drinks',
    name: 'Авторские напитки',
    items: [
      { name: 'Матча лимонад', desc: 'матча, лимон, мята', price: '280 ₽' },
      { name: 'Апельсиновый раф', desc: 'апельсин, сливки, эспрессо', price: '270 ₽' },
      { name: 'Ягодный тоник', desc: 'малина, тоник, лайм', price: '250 ₽' },
      { name: 'Лимонная пена', desc: 'лимонный сок, пена, имбирный эль', price: '240 ₽' },
    ],
  },
  {
    id: 'pastry',
    name: 'Выпечка и десерты',
    items: [
      { name: 'Круассан', desc: 'классический, масляный', price: '160 ₽' },
      { name: 'Пончик с малиной', desc: 'дрожжевое тесто, малиновый крем', price: '180 ₽' },
      { name: 'Десерт в стаканчике', desc: 'сезонный, меняется еженедельно', price: '220 ₽' },
      { name: 'Тарталетка', desc: 'сезонная начинка', price: '200 ₽' },
      { name: 'Торт (кусок)', desc: 'уточняйте у бариста', price: 'от 250 ₽' },
    ],
  },
  {
    id: 'bread',
    name: 'Хлеб',
    items: [
      { name: 'Тартин пшеничный', desc: 'целый / половина', price: '280 / 140 ₽' },
      { name: 'Тартин деревенский с овощами', desc: 'целый / половина', price: '350 / 180 ₽' },
      { name: 'Луковый багет', desc: '', price: '198 ₽' },
      { name: 'Ржаной хлеб', desc: 'на закваске', price: '260 ₽' },
      { name: 'Хлеб с сухофруктами', desc: '', price: '290 ₽' },
    ],
  },
  {
    id: 'food',
    name: 'Еда',
    items: [
      { name: 'Хумус с лавашом', desc: 'свежий лаваш на нашем тесте', price: '350 ₽' },
      { name: 'Тост на нашем хлебе', desc: 'выбор начинки у бариста', price: 'от 250 ₽' },
      { name: 'Суп дня', desc: 'уточняйте у бариста', price: '380 ₽' },
      { name: 'Завтрак', desc: 'яйца, тост, зелень', price: '420 ₽' },
    ],
  },
]

export default function MenuPage() {
  return (
    <main>
      <section className={styles.hero}>
        <Image
          src="/images/bakery-display.jpg"
          alt="Меню кофейни Просвет"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
          <p className={styles.heroLabel}>{SITE_TAGLINE}</p>
          <h1 className={styles.heroTitle}>Меню</h1>
        </div>
      </section>

      <nav className={styles.tabs}>
        {categories.map((cat) => (
          <a key={cat.id} href={`#${cat.id}`} className={styles.tab}>
            {cat.name}
          </a>
        ))}
      </nav>

      <div className={styles.content}>
        {categories.map((cat) => (
          <section key={cat.id} id={cat.id} className={styles.category}>
            <h2 className={styles.categoryTitle}>{cat.name}</h2>
            <div className={styles.categoryLine} />
            <div className={styles.items}>
              {cat.items.map((item) => (
                <div key={item.name} className={styles.item}>
                  <div className={styles.itemLeft}>
                    <span className={styles.itemName}>{item.name}</span>
                    {item.desc && (
                      <span className={styles.itemDesc}>{item.desc}</span>
                    )}
                  </div>
                  <span className={styles.itemPrice}>{item.price}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
