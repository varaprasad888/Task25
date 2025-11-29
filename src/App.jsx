import React from 'react';
import { ThemeProvider } from './Context/ThemeContext';  
import MultiStepForm from './MultiStepForm'; 

export default function App(){
  return (
    <ThemeProvider>
      <MultiStepForm/>
    </ThemeProvider>
  )
}