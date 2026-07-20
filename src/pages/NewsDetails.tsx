import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { DUMMY_ARTICLES, DUMMY_COMMENTS } from "../data/dummyData";
import { Sidebar } from "../components/layout/Sidebar";
import { useApp } from "../context/AppContext";
import { ReactionType, Comment } from "../types";
import {
  Clock,
  Bookmark,
  Share2,
  ThumbsUp,
  Heart,
  Smile,
  Zap,
  Frown,
  Send,
} from "lucide-react";

export const NewsDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = DUMMY_ARTICLES.find((a) => a.id === id) || DUMMY_ARTICLES[0];
  const { isBookmarked, toggleBookmark, userReactions, handleReaction } =
    useApp();
  const bookmarked = isBookmarked(article.id);
  const currentReaction = userReactions[article.id];

  const [comments, setComments] = useState<Comment[]>(DUMMY_COMMENTS);
  const [newCommentText, setNewCommentText] = useState("");
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const [activeReplyBox, setActiveReplyBox] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const reactionsList: {
    type: ReactionType;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { type: "like", label: "Like", icon: <ThumbsUp className="h-4 w-4" /> },
    {
      type: "love",
      label: "Love",
      icon: <Heart className="h-4 w-4 fill-current text-red-500" />,
    },
    {
      type: "funny",
      label: "Funny",
      icon: <Smile className="h-4 w-4 text-yellow-500" />,
    },
    {
      type: "wow",
      label: "Wow",
      icon: <Zap className="h-4 w-4 text-orange-500" />,
    },
    {
      type: "sad",
      label: "Sad",
      icon: <Frown className="h-4 w-4 text-blue-400" />,
    },
  ];

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: Comment = {
      id: `c-${Date.now()}`,
      articleId: article.id,
      author: {
        name: "You (Guest User)",
        avatar:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      },
      content: newCommentText,
      createdAt: "Just now",
      reactions: { like: 0, love: 0, funny: 0, wow: 0, sad: 0, angry: 0 },
    };

    setComments([newComment, ...comments]);
    setNewCommentText("");
  };

  const handleAddReply = (commentId: string) => {
    const text = replyText[commentId];
    if (!text || !text.trim()) return;

    setComments(
      comments.map((c) => {
        if (c.id === commentId) {
          const reply: Comment = {
            id: `r-${Date.now()}`,
            articleId: article.id,
            author: {
              name: "You (Guest User)",
              avatar:
                "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
            },
            content: text,
            createdAt: "Just now",
            reactions: { like: 0, love: 0, funny: 0, wow: 0, sad: 0, angry: 0 },
          };
          return { ...c, replies: [...(c.replies || []), reply] };
        }
        return c;
      }),
    );

    setReplyText({ ...replyText, [commentId]: "" });
    setActiveReplyBox(null);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Article Content */}
          <div className="flex flex-col gap-8 lg:col-span-8">
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-10">
              {/* Category & Date */}
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white">
                  {article.category}
                </span>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span>{article.publishedAt}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h1 className="mb-6 font-serif text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                {article.title}
              </h1>

              {/* Author & Share Bar */}
              <div className="mb-8 flex flex-col justify-between gap-4 border-y border-slate-100 py-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {article.author.name}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {article.author.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200"
                  >
                    <Share2 className="h-4 w-4" />
                    <span>{copied ? "Link Copied!" : "Share"}</span>
                  </button>
                  <button
                    onClick={() => toggleBookmark(article.id)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${bookmarked ? "bg-orange-500 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                  >
                    <Bookmark className="h-4 w-4 fill-current" />
                    <span>{bookmarked ? "Saved" : "Save"}</span>
                  </button>
                </div>
              </div>

              {/* Featured Image */}
              <div className="mb-8 aspect-video overflow-hidden rounded-2xl">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Content Paragraphs */}
              <div className="prose prose-slate flex max-w-none flex-col gap-6 font-serif text-base leading-relaxed text-slate-700 sm:text-lg">
                {article.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Tags */}
              <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Reaction Buttons */}
              <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
                <h3 className="mb-4 font-serif text-lg font-bold text-slate-900">
                  How do you feel about this story?
                </h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {reactionsList.map((r) => {
                    const count =
                      article.reactions[r.type] +
                      (currentReaction === r.type ? 1 : 0);
                    const isSelected = currentReaction === r.type;
                    return (
                      <button
                        key={r.type}
                        onClick={() => handleReaction(article.id, r.type)}
                        className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all ${isSelected ? "border-blue-600 bg-blue-600 text-white shadow-md" : "border-slate-200 bg-white text-slate-700 hover:border-blue-400"}`}
                      >
                        {r.icon}
                        <span>{r.label}</span>
                        <span className="ml-1 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-800">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-10">
              <h3 className="mb-8 font-serif text-2xl font-bold text-slate-900">
                Discussion ({comments.length})
              </h3>

              {/* Comment Form */}
              <form onSubmit={handleAddComment} className="mb-10">
                <textarea
                  rows={3}
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  placeholder="Share your thoughts on this article..."
                  className="mb-3 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm transition-all focus:border-blue-600 focus:bg-white focus:outline-none"
                  required
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-blue-700"
                  >
                    <span>Post Comment</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>

              {/* Comments List */}
              <div className="flex flex-col gap-6">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="flex flex-col gap-4 border-b border-slate-100 pb-6 last:border-0"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={comment.author.avatar}
                        alt={comment.author.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div className="flex-1 rounded-2xl bg-slate-50 p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-900">
                            {comment.author.name}
                          </span>
                          <span className="text-xs text-slate-400">
                            {comment.createdAt}
                          </span>
                        </div>
                        <p className="mb-3 text-sm text-slate-700">
                          {comment.content}
                        </p>
                        <button
                          onClick={() =>
                            setActiveReplyBox(
                              activeReplyBox === comment.id ? null : comment.id,
                            )
                          }
                          className="text-xs font-bold text-blue-600 hover:underline"
                        >
                          Reply
                        </button>
                      </div>
                    </div>

                    {/* Nested Replies */}
                    {comment.replies &&
                      comment.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="ml-12 flex items-start gap-4"
                        >
                          <img
                            src={reply.author.avatar}
                            alt={reply.author.name}
                            className="h-8 w-8 rounded-full object-cover"
                          />
                          <div className="flex-1 rounded-2xl bg-slate-50/70 p-3.5">
                            <div className="mb-1 flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-900">
                                {reply.author.name}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {reply.createdAt}
                              </span>
                            </div>
                            <p className="text-xs text-slate-700">
                              {reply.content}
                            </p>
                          </div>
                        </div>
                      ))}

                    {/* Reply Input Box */}
                    {activeReplyBox === comment.id && (
                      <div className="ml-12 flex gap-2">
                        <input
                          type="text"
                          value={replyText[comment.id] || ""}
                          onChange={(e) =>
                            setReplyText({
                              ...replyText,
                              [comment.id]: e.target.value,
                            })
                          }
                          placeholder="Write a reply..."
                          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs focus:border-blue-600 focus:outline-none"
                        />
                        <button
                          onClick={() => handleAddReply(comment.id)}
                          className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          Reply
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
};
