import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { createPageUrl } from "@/utils";

const PAGE_SEQUENCE = [
  { name: "Home", url: createPageUrl("Home") },
  { name: "About", url: createPageUrl("About") },
  { name: "Projects", url: createPageUrl("Projects") },
  { name: "Skills", url: createPageUrl("Skills") },
  { name: "Achievements", url: createPageUrl("Achievements") },
  { name: "Education", url: createPageUrl("Education") },
  { name: "Contact", url: createPageUrl("Contact") }
];

export default function NextPageButton({ currentPageName }) {
  const navigate = useNavigate();
  
  const currentIndex = PAGE_SEQUENCE.findIndex(page => page.name === currentPageName);
  const previousPage = currentIndex > 0 ? PAGE_SEQUENCE[currentIndex - 1] : null;
  const nextPage = currentIndex !== -1 && currentIndex < PAGE_SEQUENCE.length - 1 
    ? PAGE_SEQUENCE[currentIndex + 1] 
    : null;

  const handleNavigate = (page) => {
    navigate(page.url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex justify-center items-center py-12">
      <div className="flex gap-4">
        {previousPage && (
          <Button
            onClick={() => handleNavigate(previousPage)}
            size="lg"
            variant="outline"
            className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-8 py-6 rounded-xl transition-all hover:scale-105 flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous Page</span>
          </Button>
        )}
        
        {nextPage && (
          <Button
            onClick={() => handleNavigate(nextPage)}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
          >
            <span>Next Page</span>
            <ChevronRight className="w-5 h-5" />
          </Button>
        )}
      </div>
    </div>
  );
}