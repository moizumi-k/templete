import type { Metadata } from 'next';
import React from 'react';
import styles from '../page.module.scss';

export const metadata: Metadata = {
  title: '事業案内 | テンプレート',
  description: 'テンプレートの事業案内ページ',
};

const page = () => {
  return (
    <main className={styles.main}>
      <div className={styles.description}>aaaaaa</div>
    </main>
  );
};

export default page;
