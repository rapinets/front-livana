import styles from "./Loader.module.css";

function Loader() {
  const loaderInner = "flex items-center justify-center h-full";

  return (
    <div className="loader__container">
      <div className={loaderInner}>
        <div className={styles.loader}></div>
      </div>
    </div>
  );
}

export default Loader;
