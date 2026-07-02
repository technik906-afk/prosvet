import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>просвет</span>
      <span>© 2025 Кофейня и пекарня Просвет</span>
    </footer>
  )
}
