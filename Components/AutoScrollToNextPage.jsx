import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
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

export function useAutoScrollToNextPage(currentPageName) {
  const navigate = useNavigate();
  const timeoutRef = useRef(null);
  const hasNavigatedRef = useRef(false);

  useEffect(() => {
    hasNavigatedRef.current = false;

    const handleScroll = () => {
      if (hasNavigatedRef.current) return;

      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;

      if (isAtBottom) {
        const currentIndex = PAGE_SEQUENCE.findIndex(page => page.name === currentPageName);
        
        if (currentIndex !== -1 && currentIndex < PAGE_SEQUENCE.length - 1) {
          if (!timeoutRef.current) {
            hasNavigatedRef.current = true;
            
            timeoutRef.current = setTimeout(() => {
              const nextPage = PAGE_SEQUENCE[currentIndex + 1];
              navigate(nextPage.url);
              window.scrollTo({ top: 0, behavior: "instant" });
            }, 2000);
          }
        }
      } else {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
          hasNavigatedRef.current = false;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentPageName, navigate]);
}

export default function AutoScrollToNextPage({ currentPageName }) {
  useAutoScrollToNextPage(currentPageName);
  return null;
}