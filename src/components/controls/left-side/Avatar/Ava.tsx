import styles from './Ava.module.less'

type Props = {
    name: string
    email: string
    imageSrc: string
    notificationCount: number
}

const Ava = ({
    name,
    email,
    imageSrc,
    notificationCount
}: Props) => {
    const min = 0
    const max = 99

    const shakeableStyleName = `${notificationCount == 0 ? styles.shakeable : ''}`

    return (
        <div className={styles.container}>
            <div className={styles['image-div']}>
                {
                    notificationCount > min
                    && <div className={styles.notification}>
                        {notificationCount > max ? `${max}+` : notificationCount}
                    </div>
                }
                <img
                    className={`${styles.image} ${shakeableStyleName}`}
                    src={imageSrc}
                />
            </div>

            <div className={styles.profile}>
                <div className={styles.name}>{name}</div>
                <div className={styles.email}>{email}</div>
            </div>
        </div>
    )
}

export default Ava