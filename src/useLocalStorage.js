import { useState, useEffect, useRef } from "react";

export default function useLocalStorage(key, initialValue) {
    const tabKey = useRef(
        sessionStorage.getItem("tabKey") ||
        (() => {
            const id = `${key}_${crypto.randomUUID()}`;
            sessionStorage.setItem("tabKey", id);
            return id;
        })()
    );

    const [data, setData] = useState(() => {
        const stored = localStorage.getItem(tabKey.current);
        return stored ? JSON.parse(stored) : initialValue;
    });

    useEffect(() => {
        localStorage.setItem(tabKey.current, JSON.stringify(data));
    }, [ data]);

    return [data, setData];
}