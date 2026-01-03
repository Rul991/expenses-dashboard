import styles from './Menu.module.less'

type Button = string

type Props = {
    buttons: Button[]
    chosenButton?: number
    onClick?: (i: number) => void
}

const Menu = ({
    buttons,
    chosenButton = -1,
    onClick: onRawClick = () => {}
}: Props) => {
    return (
        <div className={styles.container}>
            {
                buttons.map((name, i) => {
                    const className = `${styles.button} ${i == chosenButton ? styles['choosed-button'] : ''}`
                    const onClick = () => {
                        if(chosenButton == i) return
                        onRawClick(i)
                    }
                    return (
                        <div
                            key={i}
                            onClick={() => onClick()}
                            className={className}
                        >{name}</div>
                    )
                })
            }
        </div>
    )
}

export default Menu