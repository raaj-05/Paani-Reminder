import React, { createContext, useState } from 'react';


export const AppContext = createContext();


export const AppProvider = ({ children }) => {
    const [current, setCurrent] = useState(0);
    const [total, setTotal] = useState(0);
    const [interval , setInterval] = useState(null);

  return (
    <AppContext.Provider value={{ current,setCurrent,total,setTotal,interval , setInterval}}>
      {children}
    </AppContext.Provider>
  );
};
