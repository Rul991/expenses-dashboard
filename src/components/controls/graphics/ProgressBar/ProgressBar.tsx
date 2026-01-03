import StringUtils from '../../../../utils/StringUtils'
import styles from './ProgressBar.module.less'

type Props = {
    max?: number
    value: number
    title: string
    color?: string
    background?: string
}

const ProgressBar = ({
    max = 100,
    value,
    title,
    color = '#31BA96',
    background = '#ECEFF5'
}: Props) => {
    return (
        <div className={styles.container}>
            <div className={styles.info}>
                <div className={styles.title}>{title}</div>
                <div className={styles.count}>{StringUtils.toFormattedNumber(value.toFixed(3))}</div>
            </div>
            <div
                className={styles['progress-background']}
                style={{background}}
            >
                <div
                    className={styles['progress-line']}
                    style={{background: color, width: `${value / max * 100}%`}}
                ></div>
            </div>
        </div>
    )
}

export default ProgressBar