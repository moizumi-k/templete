import type { Metadata } from 'next';
import Home from './components/pages/Home';

export const metadata: Metadata = {
  title: 'テンプレート',
  description: 'テンプレートのトップページ',
};

export default function Page() {
  return <Home />;
}
