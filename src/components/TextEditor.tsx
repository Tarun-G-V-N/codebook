import { useState, useEffect, useRef } from 'react';
import MDEditor from "@uiw/react-md-editor";
import { Cell } from '../state';
import { useActions } from '../hooks/use-actions';
import { useTypedSelector } from '../hooks/use-typed-selector';

interface TextEditorProps {
    cell: Cell;
}

const TextEditor: React.FC<TextEditorProps> = ({ cell }) => {

    const ref = useRef<HTMLDivElement>(null);
    const [editing, setEditing] = useState(false);
    const { updateCell } = useActions();
    const updatedContent = useTypedSelector((state) => state.cells.data[cell.id].content);

    useEffect(() => {
        const listener = (event: PointerEvent) => {
            if(ref.current && event.target && ref.current.contains(event.target as Node)) {
                return;
            }
            setEditing(false);
        }

        document.addEventListener('click', listener, {capture: true});

        return () => {
            document.removeEventListener('click', listener, {capture: true});
        }
    }, []);

    if(editing) {
        return <div ref={ref} className='text-editor'>
                <MDEditor value={updatedContent} onChange={(value) => updateCell(cell.id, value || '')}/>
            </div>
    }

    return (
        <div onClick={() => setEditing(true)} className='text-editor card'>
            <div className='card-content'>
                <MDEditor.Markdown source={cell.content || 'Click to edit'}/>
            </div>
        </div>
    )
}

export default TextEditor;