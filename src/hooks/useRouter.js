import { useState, useEffect, useMemo, useCallback } from 'react';

export function useRouter() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || '/login');
  useEffect(() => {
    const handler = () => setRoute(window.location.hash.slice(1) || '/login');
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);
  const navigate = useCallback((path) => { window.location.hash = path; }, []);
  const params = useMemo(() => {
    const parts = route.split('/').filter(Boolean);
    return { base: '/' + (parts[0] || ''), id: parts[1] || null, sub: parts[2] || null };
  }, [route]);
  return { route, navigate, params };
}