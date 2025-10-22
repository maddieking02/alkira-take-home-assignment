import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header style={{ backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
      <nav style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '1.2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          textDecoration: 'none'
        }}>
          <Image
            src="/alkira-logo.png"
            alt="Alkira Logo"
            width={100}
            height={32}
            style={{ marginRight: '0.5rem' }}
          />
        </Link>
      </nav>
    </header>
  );
}