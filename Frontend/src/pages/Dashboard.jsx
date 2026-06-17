import React from 'react'
import { styles } from '../assets/dummyStyles'

const Dashboard = () => {
  return (
    <>
      <div className={styles.header.container}>
        <div>
          <h1 className={styles.header.title}>Dashboard</h1>
          <p className={styles.header.subtitle}>Welcome</p>
        </div>
      </div>
      <div className={styles.statCards.grid}>
        <div className={styles.statCards.card}>
          <div className={styles.statCards.cardHeader}>
            <div>
              <p className={styles.statCards.cardTitle}>Total</p>
              <p className={styles.statCards.cardValue}>600</p>
            </div>
            <div className={styles.statCards.iconContainer("teal")}>
              $
            </div>
          </div>
          <div className={styles.statCards.cardFooter}>
            footer
          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard