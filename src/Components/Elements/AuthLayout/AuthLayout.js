import React from "react";
import styles from "./style.module.css";

// Split-screen shell for the Login page: a white form side and a green panel
// with floating shapes, taken from NBA_MAIN's AuthLayout.
// Auditor: login only. NBA_MAIN's Sign Up page, the panel's SIGN UP / SIGN IN
// switch and the page-switch animation are removed (the Auditor app has no
// sign-up flow); the panel shows a welcome text instead.
const AuthLayout = ({ children }) => (
  <div className={`${styles.shell} ${styles.loginMode}`}>
    <section className={styles.formSide}>
      <div className={styles.formInner}>{children}</div>
    </section>

    <aside className={styles.panel}>
      <span className={`${styles.shape} ${styles.triangleBig}`} />
      <span className={`${styles.shape} ${styles.triangleSmall}`} />
      <span className={`${styles.shape} ${styles.diamond}`} />
      <span className={`${styles.shape} ${styles.circleBig}`} />
      <span className={`${styles.shape} ${styles.dotOne}`} />
      <span className={`${styles.shape} ${styles.dotTwo}`} />
      <span className={`${styles.shape} ${styles.bar}`} />

      <div className={styles.panelContent}>
        <h2 className={styles.panelTitle}>Welcome, Auditor!</h2>
        <p className={styles.panelText}>
          Sign in with your LDAP ID to view the Security Admin audit reports.
        </p>
      </div>
    </aside>
  </div>
);

export default AuthLayout;
