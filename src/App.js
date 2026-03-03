import { ProductProvider } from "./context/ProductContext";
import Catalog from "./pages/Catalog";
import "./style.css";
function App() {
  return (
    <ProductProvider>
      <Catalog />
    </ProductProvider>
  );
}

export default App;