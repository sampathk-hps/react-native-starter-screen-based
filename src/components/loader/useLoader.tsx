import { useState } from 'react';

const useLoader = (): {
  isVisible: boolean;
  showLoader: (message?: string) => void;
  hideLoader: () => void;
  message: string | undefined;
} => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState<string | undefined>();

  const showLoader = (msg?: string) => {
    setMessage(msg);
    setIsVisible(true);
  };

  const hideLoader = () => setIsVisible(false);

  return { isVisible, showLoader, hideLoader, message };
};

export default useLoader;
