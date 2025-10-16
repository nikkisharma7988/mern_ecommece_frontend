import styles from "../loader.module.css";
import { FaSpinner } from "react-icons/fa";

const Loader = () => {
	return (
		<div className={styles.wrap} role="status" aria-live="polite">
			<div className={styles.card}>
				<div className={styles.spinner} aria-hidden>
					<FaSpinner />
				</div>
				<p className={styles.text}>Page is loading…</p>
			</div>
		</div>
	);
};

export default Loader;
