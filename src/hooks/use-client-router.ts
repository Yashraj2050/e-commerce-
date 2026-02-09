'use client';

import { useState, useCallback } from 'react';

export type Route = 'home' | 'products' | 'product-details' | 'cart' | 'checkout' | 'auth' | 'profile' | 'categories' | 'brands' | 'wishlist';

export function useClientRouter() {
  const [currentRoute, setCurrentRoute] = useState<Route>('home');
  const [params, setParams] = useState<Record<string, string>>({});

  const navigate = useCallback((route: Route, newParams?: Record<string, string>) => {
    setCurrentRoute(route);
    if (newParams) {
      setParams(newParams);
    } else {
      setParams({});
    }
    window.scrollTo(0, 0);
  }, []);

  const getParam = useCallback((key: string) => {
    return params[key];
  }, [params]);

  return {
    currentRoute,
    navigate,
    getParam,
    params,
  };
}
