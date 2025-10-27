  const addToast = useCallback((type, icon, message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, icon, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);

