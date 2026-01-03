import { useState } from 'react'
import Ava from '../../controls/left-side/Avatar'
import Menu from '../../controls/left-side/Menu'
import styles from './SidePanel.module.less'

const SidePanel = () => {
    const [chosenButton, setChosenButton] = useState(1)
    const [notificationCount, _setNotificationCount] = useState(4)

    return (
        <div className={styles.container}>
            <div>
                <Ava
                    name={'Samantha'}
                    email={'samantha@email.com'}
                    imageSrc={'/images/people/samantha.png'}
                    notificationCount={notificationCount}
                />
                <Menu
                    buttons={[
                        'Dashboard',
                        'Expenses',
                        'Wallets',
                        'Summary',
                        'Accounts',
                        'Settings',
                    ]}
                    chosenButton={chosenButton}
                    onClick={i => {
                        setChosenButton(i)
                    }}
                />
            </div>
        </div>
    )
}

export default SidePanel