import type { DayExpense } from '../../../../types/expenses'
import ExpenseElement from '../ExpenseElement'
import ExpenseTitle from '../ExpenseTitle'
import styles from './DayExpenseElement.module.less'

type Props = DayExpense

const DayExpenseElement = ({
    date,
    expenses
}: Props) => {
    return <div className={styles.container}>
        <ExpenseTitle date={date} />
        {
            expenses.map((
                {
                    type,
                    price,
                    date: expenseDate,
                    product
                },
                i
            ) => {
                return (
                    <ExpenseElement
                        type={type}
                        price={price}
                        date={expenseDate}
                        product={product}
                        key={i}
                    />
                )
            })
        }
    </div>
}

export default DayExpenseElement