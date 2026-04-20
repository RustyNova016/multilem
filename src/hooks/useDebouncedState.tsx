import { debounce } from "lodash";
import { useEffect, useState } from "react";

export function useDebouncedState<T>(initialState: T | (() => T)) {
    const [data, setData] = useState<T>(initialState);
    const [debounced, setDebounced] = useState<T>(initialState);

    const debouncedData = debounce((value: T) => {
        setDebounced(value);
    }, 300);

    useEffect(() => {
        debouncedData(data);
    }, [data, debouncedData]);

    return {
        data: data,
        debounced: debounced,
        setData: setData
    }
}