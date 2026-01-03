import type { Expense, ExpenseType } from '../../../../types/expenses'
import DateUtils from '../../../../utils/DateUtils'
import styles from './ExpenseElement.module.less'

type Props = Expense

const colors: Record<ExpenseType, string> = {
    entertainment: '#4BA83D',
    food: '#DC3434',
    grocery: '#32A7E2',
    housing: '#FF8700',
    transport: '#B548C6',
}

const types: Record<ExpenseType, string> = {
    entertainment: 'Entertainment',
    food: 'Food and Drink',
    grocery: 'Grocery',
    housing: 'Housing',
    transport: 'Transportation'
}

const ExpenseElement = ({
    type,
    price,
    date,
    product,
}: Props) => {
    return (
        <div className={styles.container}>
            <div
                className={styles['image-background']}
                style={{
                    background: colors[type]
                }}
            >
                <img
                    src={`/images/products/${type}.svg`}
                    alt={type}
                    className={styles.image}
                />
            </div>

            <div className={styles.info}>
                <div className={styles.type}>{types[type]}</div>
                <div className={styles['date-and-product']}>
                    {DateUtils.toHHMM(date)} • {product}
                </div>
            </div>

            <div className={styles.price}>{price.toFixed(3)}</div>
        </div>
    )
}

export default ExpenseElement