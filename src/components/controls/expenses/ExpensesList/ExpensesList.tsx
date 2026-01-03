import type { ExpensesListProps } from '../../../../types/expenses'
import DayExpenseElement from '../DayExpenseElement'
import styles from './ExpensesList.module.less'

const ExpensesList = ({
    expenses
}: ExpensesListProps) => {
    return (
        <div className={styles.container}>
            {
                expenses.map(({ expenses: dayExpenses, date: dayDate }, i) => {
                    return (
                        <DayExpenseElement key={i} expenses={dayExpenses} date={dayDate} />
                    )
                })
            }
        </div>
    )
}

export default ExpensesList