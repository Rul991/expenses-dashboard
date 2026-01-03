import { useEffect, useRef } from 'react'
import styles from './ColumnarGraphic.module.less'

type Props = {
    max?: number
    values: number[]
    columnWidth?: number
    chosenColor?: string
    chosenColumn?: number
    gap?: number
}

const ColumnarGraphic = (props: Props) => {
    const {
        values,
        max = Math.max(...values),
        columnWidth = 16,
        chosenColor = '#157AFF',
        gap = 7,
        chosenColumn = -1
    } = props

    const canvasWidth = values.length * (columnWidth + gap) - gap
    const canvasHeight = max

    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const {
            current: canvas
        } = canvasRef
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        ctx.imageSmoothingEnabled = false
        ctx.clearRect(0, 0, canvasWidth, canvasHeight)

        values.forEach((value, i) => {
            const x = i * (gap + columnWidth)
            const y = Math.max(0, max - value)
            const isChosen = i == chosenColumn

            ctx.fillStyle = chosenColor
            ctx.globalAlpha = isChosen ? 1 : 0.2

            ctx.fillRect(x, y, columnWidth, canvasHeight)
        })
    }, [
        canvasRef,
        props
    ])

    return <canvas
        ref={canvasRef}
        width={canvasWidth}
        height={canvasHeight}
        className={styles.container}
    >This is columnar graphic, pls update ur browser</canvas>
}

export default ColumnarGraphic