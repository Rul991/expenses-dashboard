import { useState } from 'react'
import ExpensesList from '../../../controls/expenses/ExpensesList'
import ColumnarGraphic from '../../../controls/graphics/ColumnarGraphic'
import LeftPageTitle from '../../../controls/left-page/LeftPageTitle'
import styles from './LeftMainPage.module.less'

const LeftMainPage = () => {
    const [values, _setValues] = useState([
        35,
        52,
        44,
        27,
        35,
        30,
        44,
        27,
        35,
        52,
        44,
        27,
        35,
        30,
        44,
        27,
        35,
        52,
        44,
        27,
        35,
        60,
        44
    ])

    return (
        <div className={styles.container}>
            <LeftPageTitle />
            <div className={styles.graphic}>
                <ColumnarGraphic
                    values={values}
                    chosenColumn={values.length - 2}
                />
            </div>
            <ExpensesList expenses={[
                {
                    date: new Date(),
                    expenses: [
                        {
                            type: 'grocery',
                            price: -326.8,
                            date: new Date(0, 0, 1, 17, 12),
                            product: 'Belanja di pasar'
                        },

                        {
                            type: 'transport',
                            price: -15,
                            date: new Date(0, 0, 1, 17, 12),
                            product: 'Naik bus umum'
                        },

                        {
                            type: 'housing',
                            price: -185.75,
                            date: new Date(0, 0, 1, 17, 12),
                            product: 'Bayar Listrik'
                        }
                    ]
                },

                {
                    date: new Date(2020, 2, 23),
                    expenses: [
                        {
                            type: 'food',
                            price: -156,
                            date: new Date(0, 0, 1, 17, 12),
                            product: 'Makan steak'
                        },

                        {
                            type: 'entertainment',
                            price: -35.2,
                            date: new Date(0, 0, 1, 17, 12),
                            product: 'Nonton Bioskop'
                        }
                    ]
                }
            ]} />
        </div>
    )
}

export default LeftMainPage