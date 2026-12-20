import Sidebar from "./_components/Sidebar";
import { QueryCacheProvider } from "../providers";



export default function Layout({ children }: { children: React.ReactNode }) {
    return (
<QueryCacheProvider>
  <Sidebar>
    {children}
  </Sidebar>
</QueryCacheProvider>

    );
  }