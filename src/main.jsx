import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import ProductStore from "./store/index.js";
import { Provider } from "react-redux";

ReactDOM.createRoot(document.getElementById("root")).render(
	<StrictMode>
		<Provider store={ProductStore}>
			<App />
		</Provider>
	</StrictMode>
);
