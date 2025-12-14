import { store } from "./state";
import { Provider } from "react-redux";
// import CodeCell from "./components/CodeCell";
// import TextEditor from "./components/TextEditor";
import CellList from "./components/CellList";

function App() {

  return (
    <>
      <Provider store={store}>
        <CellList/>
      </Provider>
    </>
  )
}

export default App
