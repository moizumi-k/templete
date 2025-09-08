'use client';

import React, { useEffect, useState } from 'react';
import styles from './home.module.scss';

const images = ['sakan.jpg', 'kiso.jpg'];

const Home = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 10000); // 5秒ごとに切り替え

    return () => clearInterval(interval); // クリーンアップ
  }, []);

  return (
    <main className={styles.main}>
      <div className={styles.wrapper}>
        <div className={styles['image-container']}>
          {/* <img
            src={images[currentImage]}
            alt={`Image ${currentImage}`}
            className={styles['top-images']}
          /> */}
        </div>
      </div>
    </main>
  );
};

export default Home;
