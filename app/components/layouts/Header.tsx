'use client';

import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import styles from './header.module.scss';

const Header = () => {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles['header-inner']}>
        <Link href='/' className={pathname === '/' ? styles.active : ''}>
          <p>テンプレート</p>
        </Link>
        <nav className={styles['menu-wapper']}>
          <ul className={styles.list}>
            <li>
              <Link href='/' className={pathname === '/' ? styles.active : ''}>
                TOP
              </Link>
            </li>
            <li>
              <Link
                href='/company'
                className={pathname === '/company' ? styles.active : ''}
              >
                会社概要
              </Link>
            </li>
            <li>
              <Link
                href='/business'
                className={pathname === '/business' ? styles.active : ''}
              >
                事業案内
              </Link>
            </li>
            <li>
              <Link
                href='/recruit'
                className={pathname === '/recruit' ? styles.active : ''}
              >
                採用情報
              </Link>
            </li>
            <li>
              <Link
                href='/contact'
                className={pathname === '/contact' ? styles.active : ''}
              >
                お問い合わせ
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
