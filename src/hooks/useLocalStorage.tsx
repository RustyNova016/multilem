
import { useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
    // State to store our value
    const [storedValue, setStoredValue] = useState(initialValue);
    const [loaded, setLoaded] = useState(false);

    if (typeof window !== 'undefined' && !loaded) { // Check if we're running in the browser.
        const item = window.localStorage.getItem(key);
        setStoredValue(item ? JSON.parse(item) : initialValue);
        setLoaded(true);
    }

    // Return a wrapped version of useState's setter function
    const setValue = (value: T) => {
        try {
            // Allow value to be a function so we have the same API as useState
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            setLoaded(true);

            if (typeof window !== 'undefined') {
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error) {
            console.log(error);
        }
    };

    return [storedValue, setValue];
}

