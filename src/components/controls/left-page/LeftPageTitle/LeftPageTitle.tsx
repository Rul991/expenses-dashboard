import LeftPageImages from '../LeftPageImages'
import styles from './LeftPageTitle.module.less'

const LeftPageTitle = () => {
    return (
        <>
            <div className={styles.container}>
                <h1 className={styles.h1}>Expenses</h1>
                <LeftPageImages images={[
                    'images/people/layla.png',
                    'images/people/tom.png',
                    'images/people/zuri.png',
                ]} />
            </div>
            <h3 className={styles.h3}>01 - 25 March, 2020</h3>
        </>
    )
}

export default LeftPageTitle