import styles from './LeftPageImages.module.less'

type Props = {
    images: string[]
}

const LeftPageImages = ({
    images
}: Props) => {
    return (
        <div className={styles.container}>
            {
                images.map((src, i) => {
                    return <img className={styles.image} key={i} src={src} alt='people image'/>
                })
            }
            <img className={styles.plus} src="images/icons/plus.svg" alt="+" />
        </div>
    )
}

export default LeftPageImages