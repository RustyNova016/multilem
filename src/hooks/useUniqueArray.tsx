import { useState } from "react";
import _ from 'lodash';

export type UniqueArray<T> = {
    list: T[],
    add_item: (val: T) => void;
    remove_item: (val: T) => void;
};

export function useUniqueArray<T>(): UniqueArray<T> {
    const [list, setList] = useState<T[]>([]);

    const add_item = (val: T) => {
        if (list.some((elem) => _.isEqual(elem, val))) {
            return;
        }

        setList([...list, val]);
    };

    const remove_item = (val: T) => {
        setList(list.filter((elem) => !_.isEqual(elem, val)));
    };

    return {
        list: list,
        add_item: add_item,
        remove_item: remove_item
    };
}