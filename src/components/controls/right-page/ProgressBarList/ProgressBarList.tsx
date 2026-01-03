import { useEffect, useState } from 'react'
import ProgressBar from '../../graphics/ProgressBar'
import styles from './ProgressBarList.module.less'

type Value = {
    value: number
    title: string
}

type Props = {
    values: Value[]
    max?: number
    color?: string
    background?: string
}

const ProgressBarList = ({
    values,
    color,
    background,
    max: propMax
}: Props) => {
    const [max, setMax] = useState(0)

    useEffect(() => {
        const max = propMax ?? values.reduce(
            (prev, { value }) => prev + value,
            0
        )
        setMax(max)
    }, [propMax, values])

    return (
        <div className={styles.container}>
            {
                values.map(({ value, title }, i) => {
                    return <ProgressBar
                        value={value}
                        max={max}
                        key={i}
                        title={title}
                        color={color}
                        background={background}
                    />
                })
            }
        </div>
    )
}

export default ProgressBarList