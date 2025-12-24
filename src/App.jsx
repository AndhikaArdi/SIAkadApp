import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import router from "@/Routes/Router";
import { AuthProvider } from './Utils/Contexts/AuthContext';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Toaster position="top-right" />
        <RouterProvider router={router} />;
      </AuthProvider>
    </QueryClientProvider>
  )
};

export default App;