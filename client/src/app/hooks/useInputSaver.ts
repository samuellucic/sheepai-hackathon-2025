'use client';

import { useCallback, useState } from 'react';

const useInputSaver = (multiple: number = 50, length: number = 30) => {
  const [counter, setCounter] = useState(0);
  const [contents, setContents] = useState<string[]>([]);

  const onChange = useCallback(
    (value: string) => {
      if (value && value.length >= length && counter % multiple === 0) {
        setContents((prev) => [...prev, value]);
        setCounter(1);
      } else if (value && value.length >= length) {
        setCounter((prev) => prev + 1);
      }
    },
    [counter, length, multiple]
  );

  const reset = useCallback(() => setContents([]), []);

  return [contents, onChange, reset] as const;
};

export default useInputSaver;
