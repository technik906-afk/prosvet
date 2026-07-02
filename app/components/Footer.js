import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <a href="/" className={styles.logo}>просвет</a>
      <span>© {new Date().getFullYear()} Кофейня и пекарня Просвет</span>
    </footer>
  )
}
