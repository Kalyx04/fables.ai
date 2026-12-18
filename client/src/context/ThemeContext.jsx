import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [readerTheme, setReaderTheme] = useState('dark'); // 'dark', 'midnight', 'sepia', 'light'
  const [fontSize, setFontSize] = useState(18); // px
  const [fontFamily, setFontFamily] = useState('serif'); // 'serif', 'sans', 'mono'

  return (
    <ThemeContext.Provider
      value={{
        readerTheme,
        setReaderTheme,
        fontSize,
        setFontSize,
        fontFamily,
        setFontFamily,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
