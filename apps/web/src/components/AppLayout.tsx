import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Routes, Route } from "react-router-dom";
import IdeaPage from "../screens/IdeaPage";
import QuotesPage from "../screens/QuotesPage";
import GetIdeasPage from "../screens/GetIdeasPage";
import CollectRelevantIdeasPage from "../screens/CollectRelevantIdeasPage";
import MentorsPage from "../screens/MentorsPage";
import MentorDetailPage from "../screens/MentorDetailPage";
import SourceDetailPage from "../screens/SourceDetailPage";
import AnchorsPage from "../screens/AnchorsPage";
import NotFound from "../screens/NotFound";

export function AppLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-12 flex items-center border-b border-border px-2">
            <SidebarTrigger />
          </header>
          <main className="flex-1 overflow-auto p-4">
            <Routes>
              <Route path="/" element={<IdeaPage />} />
              <Route path="/quotes" element={<QuotesPage />} />
              <Route path="/get-ideas" element={<GetIdeasPage />} />
              <Route path="/collect-relevant-ideas" element={<CollectRelevantIdeasPage />} />
              <Route path="/mentors" element={<MentorsPage />} />
              <Route path="/mentors/:id" element={<MentorDetailPage />} />
              <Route path="/source/:id" element={<SourceDetailPage />} />
              <Route path="/anchors" element={<AnchorsPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

