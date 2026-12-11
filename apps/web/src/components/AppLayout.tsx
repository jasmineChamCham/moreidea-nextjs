import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Routes, Route } from "react-router-dom";
import IdeaPage from "../pages/IdeaPage";
import QuotesPage from "../pages/QuotesPage";
import GetIdeasPage from "../pages/GetIdeasPage";
import CollectRelevantIdeasPage from "../pages/CollectRelevantIdeasPage";
import MentorsPage from "../pages/MentorsPage";
import MentorDetailPage from "../pages/MentorDetailPage";
import SourceDetailPage from "../pages/SourceDetailPage";
import AnchorsPage from "../pages/AnchorsPage";
import NotFound from "../pages/NotFound";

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
