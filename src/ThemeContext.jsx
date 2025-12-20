

import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
   
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('appTheme') || 'dark';
    });

    
    useEffect(() => {
       
        document.body.className = theme === 'dark' ? 'theme-dark' : 'theme-light';
        
        
        localStorage.setItem('appTheme', theme);
    }, [theme]); 

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const isDark = theme === 'dark';

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, isDark }}>
            {children}
        </ThemeContext.Provider>
    );
};