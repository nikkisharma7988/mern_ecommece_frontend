import { Link } from "react-router"
import { FaCheckCircle } from "react-icons/fa"
import styles from "./css/success.module.css"

export const Success = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <FaCheckCircle className={styles.icon} />
        <h1 className={styles.title}>Payment Successfully Done</h1>
        <p className={styles.message}>Thank you for your purchase!</p>
        <Link to="/" className={styles.continueButton}>
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}