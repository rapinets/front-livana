import Icon from "@/shared/Icon";

function OurBrand({ styles }) {
  return (
    <div className={styles.brandContainer}>
      <h3 className={styles.brandTitle}>What makes our brand different</h3>
      <ul className={styles.brandList}>
        <li className={styles.brandItem}>
          <Icon
            id="delivery"
            width={24}
            height={24}
            className={styles.brandIcon}
          />
          <h4 className={styles.brandItemTitle}>Next day as standard</h4>
          <p>Order before 3pm and get your order the next day as standard</p>
        </li>
        <li className={styles.brandItem}>
          <Icon
            id="checkmark"
            width={24}
            height={24}
            className={styles.brandIcon}
          />
          <h4 className={styles.brandItemTitle}>Made by true artisans</h4>
          <p>Handmade crafted goods made with real passion and craftmanship</p>
        </li>
        <li className={styles.brandItem}>
          <Icon
            id="purchase"
            width={24}
            height={24}
            className={styles.brandIcon}
          />
          <h4 className={styles.brandItemTitle}>Unbeatable prices</h4>
          <p>
            For our materials and quality you won’t find better prices anywhere
          </p>
        </li>
        <li className={styles.brandItem}>
          <Icon
            id="sprout"
            width={24}
            height={24}
            className={styles.brandIcon}
          />
          <h4 className={styles.brandItemTitle}>Recycled packaging</h4>
          <p>
            We use 100% recycled packaging to ensure our footprint is manageable
          </p>
        </li>
      </ul>
    </div>
  );
}

export default OurBrand;
