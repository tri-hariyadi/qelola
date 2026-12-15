import { useEffect, useRef } from 'react';

const useUpdateEffect = <T>(effect: () => void, deps: Array<T>) => {
  const isInitialMount = useRef(true);
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    return effect();
  }, deps);
};

export default useUpdateEffect;
