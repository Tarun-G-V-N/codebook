import { useEffect, useRef } from 'react';

interface PreviewProps {
    code: string;
    error: string;
}

const html = `
    <html>
      <head></head>
      <body>
        <div id = 'root'></div>
        <script>
          const handleError = (err) => {
            const root = document.getElementById('root');
            root.innerHTML = '<div style = "color: red;"><h4>Runtime Error</h4>'+ err +'</div>';
            console.error(err);
          }

          window.addEventListener('error', (event) => {
            event.preventDefault();
            handleError(event.error);
          });

          window.addEventListener('message', (event) => {
            try {
              eval(event.data);
            } catch(err) {
              handleError(err);
            }
          }, false);
        </script>
      </body>
    </html>
  `;

const Preview: React.FC<PreviewProps> = ({ code, error }) => {

    const iframe = useRef<any>(null);
    const isIframeReady = useRef<boolean>(false);

    useEffect(() => {
        if (isIframeReady.current && iframe.current?.contentWindow) {
            if (code.trim() === '') {
                // Clear the preview when code is empty
                iframe.current.contentWindow.postMessage(
                    'document.getElementById("root").innerHTML = "";',
                    '*'
                );
            } else {
                iframe.current.contentWindow.postMessage(code, '*');
            }
        }
    }, [code]);

    const handleIframeLoad = () => {
        isIframeReady.current = true;
        if(iframe.current?.contentWindow) {
            if (code.trim() === '') {
                // Clear the preview when code is empty
                iframe.current.contentWindow.postMessage(
                    'document.getElementById("root").innerHTML = "";',
                    '*'
                );
            } else {
                iframe.current.contentWindow.postMessage(code, '*');
            }
        }
    }

    return (
        <div className='preview-wrapper'>
          <iframe title='preview' ref={iframe} sandbox='allow-scripts' srcDoc={html} onLoad={handleIframeLoad}/>
          {error && <div className='preview-error'>{error}</div>}
        </div>
    );
}

export default Preview;