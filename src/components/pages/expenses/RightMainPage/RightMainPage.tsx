import ProgressBarList from '../../../controls/right-page/ProgressBarList'
import ViewTipsComponent from '../../../controls/right-page/ViewTipsComponent'
import styles from './RightMainPage.module.less'

const RightMainPage = () => {
    return (
        <div className={styles.container}>
            <h2>Where your money go?</h2>
            <ProgressBarList
                values={[
                    {
                        value: 872.4,
                        title: 'Food and Drinks'
                    },

                    {
                        value: 1378.2,
                        title: 'Shopping'
                    },

                    {
                        value: 928.5,
                        title: 'Housing'
                    },

                    {
                        value: 420.7,
                        title: 'Transportation'
                    },

                    {
                        value: 520,
                        title: 'Vehicle'
                    }
                ]}
                max={3132.273}
            />
            <ViewTipsComponent />
        </div>
    )
}

export default RightMainPage