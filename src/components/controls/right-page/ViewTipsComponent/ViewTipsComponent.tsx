import styles from './ViewTipsComponent.module.less'

const ViewTipsComponent = () => {
    return (
        <div className={styles.container}>
            <div className={styles.images}>
                <img className={styles['box-image']} src="/images/save-money/box.png" alt="boxes" />
                <img className={styles['flower-image']} src="/images/save-money/flower.png" alt="flower" />
            </div>
            <h2 className={styles.heading}>Save more money</h2>
            <div className={styles.description}>
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim.
            </div>
            <button className={styles.button}>VIEW TIPS</button>
        </div>
    )
}

export default ViewTipsComponent