import { useState, useEffect } from "react";    


// этот хук позволяет сохранять состояние в localStorage
// и восстанавливать его при перезагрузке страницы
const useLocalStorage = <T,>(key: string, initialValue: T): [T, (value: T) => void] => {
    // Получаем значение из localStorage или используем initialValue
    const readValue = (): T => {
        if (typeof window === 'undefined') {
            return initialValue
        }
         try{
            // тут мы пытаемся получить значение из localStorage
        const item = window.localStorage.getItem(key);
        // тут мы парсим его из JSON в нужный тип
        return item? JSON.parse(item) : initialValue;
    } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
        return initialValue;
    }
    }
   const [storedValue, setStoredValue] = useState<T>(readValue);
     // Функция для установки значения
     const setValue = (value: T) => {
        try{
            // Разрешаем значение быть функцией
            const valueToStore = typeof value === 'function' ? (value as unknown as (prev: T) => T)(storedValue) : value;
            setStoredValue(valueToStore);

            if (typeof window !== 'undefined') {
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error){
            console.warn(`Error setting localStorage key "${key}":`, error);
        }
     }
    //  тут мы слушаем событие изменения localStorage в других вкладках
     useEffect(() => {
        const handleStorageChage = (event: StorageEvent) => {
            if (event.key === key && event.newValue){
                setStoredValue(JSON.parse(event.newValue))
            }
        }
        if (typeof window === 'undefined') return;
        window.addEventListener('storage', handleStorageChage)
        return () => window.removeEventListener('storage', handleStorageChage)
     }, [key]);

     return [storedValue, setValue];
}

export default useLocalStorage;