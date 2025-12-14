import { useTypedSelector } from "./use-typed-selector";

export const useCumulativeCode = (id: string) => {

    return useTypedSelector((state) => {
    const { data, order } = state.cells;
    const codeCells = order.map((id) => data[id]);
    
    // Check if React and createRoot are already imported in any previous cells or current cell
    let hasReactImport = false;
    let hasCreateRootImport = false;
    
    for(let code of codeCells) {
      if(code.type === 'code') {
        // Match: import React from 'react' or import React from "react"
        if (!hasReactImport && /import\s+React\s+from\s+['"]react['"]/i.test(code.content)) {
          hasReactImport = true;
        }
        // Match: import { createRoot } from 'react-dom/client' or variations
        if (!hasCreateRootImport && /import\s+.*\{[^}]*createRoot[^}]*\}\s+from\s+['"]react-dom\/client['"]/i.test(code.content)) {
          hasCreateRootImport = true;
        }
        if(code.id === id) break;
      }
    }
    
    const reactImport = hasReactImport ? '' : `import React from 'react';\n`;
    const createRootImport = hasCreateRootImport ? '' : `import { createRoot } from 'react-dom/client';\n`;
    
    const showFunction = `
        ${reactImport}${createRootImport}var show = (value) => {
          const rootElement = document.getElementById('root');
          if(React.isValidElement(value)) {
            createRoot(rootElement).render(value);
          }
          if(typeof value === 'object') {
            rootElement.innerHTML = JSON.stringify(value);
            return;
          } 
          
          rootElement.innerHTML = value;
        }
      `;
    const showFunctionNoOp = 'var show = () => {}';
    const cumulativeCode = [];
    for(let code of codeCells) {
      if(code.type === 'code') {
        if(code.id === id) {
          cumulativeCode.push(showFunction);
        } else {
          cumulativeCode.push(showFunctionNoOp);
        }
        cumulativeCode.push(code.content);
      }
      if(code.id === id) break;
    }
    return cumulativeCode;
  }).join('\n');
}