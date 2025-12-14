import MonacoEditor from "@monaco-editor/react";
import prettier from "prettier/standalone";
import parserBabel from "prettier/parser-babel";
import { useRef } from "react";

interface codeEditorProps {
    value: string;
    onChange(input: string): void;
}

const CodeEditor: React.FC<codeEditorProps> = ({value, onChange}) => {

    const editorRef = useRef<any>(null);
    const onFormatClick = () => {
        //Get the value from the editor
        const unformatted = editorRef.current.getModel().getValue();
        //Format the value
        const formatted = prettier.format(unformatted, {
            parser: 'babel',
            plugins: [parserBabel],
            useTabs: false,
            semi: true,
            singleQuote: true,
        }).replace(/\n$/, '');
        //set the formatted value back in the editor
        editorRef.current.getModel().setValue(formatted);
        onChange(formatted);
    }
    
    return (
        <div className="editor-wrapper">
            <button className="button button-format is-primary is-small" onClick={onFormatClick}>Format</button>
            <MonacoEditor
                onMount={(editor) => { editorRef.current = editor; /*onChange(initialValue);*/}}
                onChange={(content) => onChange(content || '')}
                /*defaultValue={initialValue}*/ theme='vs-dark' 
                value={value}
                language="javascript" height="100%" 
                options={{wordWrap: 'on',
                    tabSize: 2,
                    minimap: {enabled: false},
                    showUnused: false,
                    folding: false,
                    lineNumbersMinChars: 3,
                    fontSize: 16,
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                }}
            />
        </div>
    )
}

export default CodeEditor;