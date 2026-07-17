import { useEffect, useRef, useState } from 'react';
import type { SupplierResponse } from '../types';
import { fetchSuppliers } from '../api/suppliers';

export type AsyncState<T> =
  | { status: 'loading'; data: null; error: null }
  | { status: 'success'; data: T; error: null }
  | { status: 'error'; data: null; error: string };

/**
 * Custom hook wrapping the supplier REST call. Demonstrates the effect
 * lifecycle: it aborts the in-flight request on unmount (or refetch) so a
 * late response can never set state on an unmounted component.
 */
export function useSuppliers(): AsyncState<SupplierResponse> & { reload: () => void } {
  const [state, setState] = useState<AsyncState<SupplierResponse>>({
    status: 'loading',
    data: null,
    error: null,
  });
  const [nonce, setNonce] = useState(0);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;
    setState({ status: 'loading', data: null, error: null });

    fetchSuppliers(controller.signal)
      .then((data) => setState({ status: 'success', data, error: null }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Failed to load suppliers';
        setState({ status: 'error', data: null, error: message });
      });

    return () => controller.abort();
  }, [nonce]);

  return { ...state, reload: () => setNonce((n) => n + 1) };
}
