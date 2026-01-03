import type { DayExpense } from '../../../../types/expenses'
import DateUtils from '../../../../utils/DateUtils'
import styles from './ExpenseTitle.module.less'

type Props = {
    date: DayExpense['date']
}

const ExpenseTitle = ({
    date
}: Props) => {
    return (
        <div className={styles.container}>
            <div className={styles.day}>{DateUtils.getFullDayName(date)}</div>
            <div className={styles.more}>
                <img 
                    src='/images/icons/more.svg'
                />
            </div>
        </div>
    )
}

export default ExpenseTitle