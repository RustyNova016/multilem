import { useSyncExternalStore, useRef } from 'react';

type StorageType = 'localStorage' | 'sessionStorage';

const getStorageObject = (type: StorageType) => {
    return type === 'localStorage' ? window.localStorage : window.sessionStorage;
};

export const useBrowserStorage = <T,>(
    key: string,
    initialValue: T,
    storageType: StorageType,
) => {
    const cachedValue = useRef<T>(initialValue);

    const getSnapshot = () => {
        try {
            const item = getStorageObject(storageType).getItem(key);
            const value = item ? JSON.parse(item) : initialValue;

            if (JSON.stringify(cachedValue.current) !== JSON.stringify(value)) {
                cachedValue.current = value;
            }

            return cachedValue.current as T;
        } catch (error) {
            console.log(error);
            return initialValue;
        }
    };

    const subscribe = (listener: () => void) => {
        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === key) {
                listener();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    };

    const setValue = (value: T | ((prev: T) => T)) => {
        try {
            const currentValue = cachedValue.current;
            const newValue = value instanceof Function ? value(currentValue) : value;

            getStorageObject(storageType).setItem(key, JSON.stringify(newValue));
            cachedValue.current = newValue;

            window.dispatchEvent(
                new StorageEvent('storage', {
                    key,
                    newValue: JSON.stringify(newValue),
                }),
            );
        } catch (error) {
            console.log(error);
        }
    };

    const value = useSyncExternalStore(subscribe, getSnapshot, () => undefined);

    return [value, setValue] as const;
};