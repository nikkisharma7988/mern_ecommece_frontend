import { Link } from "react-router"
import { FaTimesCircle } from "react-icons/fa"
import styles from "./css/cancel.module.css"

export const Cancel = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <FaTimesCircle className={styles.icon} />
        <h1 className={styles.title}>Payment Failed</h1>
        <p className={styles.message}>Something went wrong with your payment.</p>
        <Link to="/" className={styles.continueButton}>
          Try Again
        </Link>
      </div>
    </div>
  )
}