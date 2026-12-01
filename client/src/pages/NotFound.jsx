import { Link } from 'react-router-dom';
import { btn } from '@/lib/btn';
export default function NotFound() { return <section className="mx-auto max-w-lg py-24 text-center"><h1 className="text-7xl">404</h1><p className="mt-4">The page you are looking for does not exist.</p><Link className={`${btn('dark')} mt-6`} to="/">Back to home</Link></section>; }
