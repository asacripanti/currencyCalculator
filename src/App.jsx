import './App.css'
import './figmaStyles.css'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Homepage from "./components/Homepage"

function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <div>
        <Homepage />
      </div>
    </QueryClientProvider>
  )
}

export default App