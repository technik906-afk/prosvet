import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>просвет</span>
      <span>© {new Date().getFullYear()} Кофейня и пекарня Просвет</span>
    </footer>
  )
}
