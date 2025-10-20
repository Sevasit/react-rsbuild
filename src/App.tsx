import "./App.css";
import { hello } from "@app/kit";

const App = () => {
  const message = () => console.log(hello());
  return (
    <div className="content">
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <button onClick={message}>checkkk</button>
    </div>
  );
};

export default App;
