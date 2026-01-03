import LeftMainPage from '../../pages/expenses/LeftMainPage'
import RightMainPage from '../../pages/expenses/RightMainPage'
import styles from './MainPanel.module.less'

const MainPanel = () => {
    return (
        <div className={styles.container}>
            <LeftMainPage />
            <RightMainPage />
        </div>
    )
}

export default MainPanel