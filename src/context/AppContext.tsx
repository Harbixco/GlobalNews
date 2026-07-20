import React, { createContext, useContext, useState, ReactNode } from "react";
import { ReactionType } from "../types";

interface AppContextType {
  bookmarks: string[];
  toggleBookmark: (articleId: string) => void;
  isBookmarked: (articleId: string) => boolean;
  userReactions: Record<string, ReactionType>;
  handleReaction: (articleId: string, reaction: ReactionType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [bookmarks, setBookmarks] = useState<string[]>(["1"]);
  const [userReactions, setUserReactions] = useState<
    Record<string, ReactionType>
  >({});
  const [searchQuery, setSearchQuery] = useState("");

  const toggleBookmark = (articleId: string) => {
    setBookmarks((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId],
    );
  };

  const isBookmarked = (articleId: string) => bookmarks.includes(articleId);

  const handleReaction = (articleId: string, reaction: ReactionType) => {
    setUserReactions((prev) => ({
      ...prev,
      [articleId]: prev[articleId] === reaction ? undefined! : reaction,
    }));
  };

  return (
    <AppContext.Provider
      value={{
        bookmarks,
        toggleBookmark,
        isBookmarked,
        userReactions,
        handleReaction,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};
