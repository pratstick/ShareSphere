import {
  GetAllPostsQueryResult,
  GetPostsForSubredditQueryResult,
  GetUserPostsQueryResult,
} from "@/sanity.types";
import { getPostComments } from "@/sanity/lib/vote/getPostComments";
import { getPostVotes } from "@/sanity/lib/vote/getPostVotes";
import { getUserPostVoteStatus } from "@/sanity/lib/vote/getUserPostVoteStatus";
import TimeAgo from "../TimeAgo";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { MessageSquare } from "lucide-react";
import CommentInput from "../comment/CommentInput";
import CommentList from "../comment/CommentList";
import PostVoteButtons from "./PostVoteButtons";
import ReportButton from "../ReportButton";
import DeleteButton from "../DeleteButton";
import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/react";
import { Card, CardContent } from "@/components/ui/card";

interface PostProps {
  post:
    | GetAllPostsQueryResult[number]
    | GetPostsForSubredditQueryResult[number]
    | GetUserPostsQueryResult[number];
  userId: string | null;
}

async function Post({ post, userId }: PostProps) {
  const [votes, vote, comments] = await Promise.all([
    getPostVotes(post._id),
    getUserPostVoteStatus(post._id, userId),
    getPostComments(post._id, userId),
  ]);

  // Get category emoji
  const getCategoryEmoji = (category: string) => {
    const categoryMap: Record<string, string> = {
      grocery: "🛒",
      "pet-care": "🐕",
      "tech-support": "💻",
      "home-garden": "🏠",
      transportation: "🚗",
      childcare: "👶",
      tutoring: "🎓",
      repairs: "🔧",
      food: "🍽️",
      deliveries: "📦",
      health: "🏥",
      professional: "💼",
      events: "🎉",
      books: "📚",
      other: "🔄",
    };
    return categoryMap[category] || "🔄";
  };

  const helpType = post.helpType;
  const category =
    typeof post.category === "string" ? post.category : undefined;
  const isHelpRequest =
    helpType === "request" ||
    (!helpType &&
      (post.title?.toLowerCase().includes("need") ||
        post.title?.toLowerCase().includes("request") ||
        post.title?.toLowerCase().includes("looking for")));

  return (
    <article>
      <Card className="relative gap-0 overflow-hidden py-0 transition-colors hover:border-border/80">
        <CardContent className="p-0">
          <div className="flex">
            {/* Vote Buttons */}
            <PostVoteButtons
              contentId={post._id}
              votes={votes}
              vote={vote}
              contentType="post"
            />

            {/* Post Content */}
            <div className="flex-1 p-3.5 pr-20">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2 flex-wrap">
                {post.subreddit && (
                  <>
                    <Link
                      href={`/neighborhood/${post.subreddit.slug}`}
                      className="font-medium text-foreground hover:underline"
                    >
                      {post.subreddit.title}
                    </Link>
                    <span>•</span>
                  </>
                )}
                {post.author && (
                  <>
                    <span>Posted by</span>
                    <Link
                      href={`/user/${post.author.username}`}
                      className="hover:underline font-medium"
                    >
                      @{post.author.username}
                    </Link>
                    <span>•</span>
                  </>
                )}
                {post.publishedAt && (
                  <TimeAgo date={new Date(post.publishedAt)} />
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h2 className="text-lg font-semibold text-foreground">
                  {post.title}
                </h2>
                <div className="flex items-center gap-1.5">
                  {category && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                      {getCategoryEmoji(category)}{" "}
                      {category.replace("-", " ")}
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      isHelpRequest
                        ? "bg-orange-950/60 text-orange-300 border border-orange-800/40"
                        : "bg-blue-950/60 text-blue-300 border border-blue-800/40"
                    }`}
                  >
                    {isHelpRequest ? "🙋 Help Needed" : "🤝 Help Offered"}
                  </span>
                </div>
              </div>

              {post.body && (
                <div className="prose prose-sm prose-invert max-w-none text-foreground/80 mb-3">
                  <PortableText value={post.body as PortableTextBlock[]} />
                </div>
              )}

              {post.image && post.image.asset?._ref && (
                <div className="relative w-full h-64 mb-3 px-2 bg-muted/30">
                  <Image
                    src={urlFor(post.image).url()}
                    alt={post.image.alt || "Post image"}
                    fill
                    className="object-contain rounded-md p-2"
                  />
                </div>
              )}

              <button className="flex items-center px-1 py-1.5 gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{comments.length} Comments</span>
              </button>

              <CommentInput postId={post._id} />
              <CommentList
                postId={post._id}
                comments={comments}
                userId={userId}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="absolute top-3 right-3">
            <div className="flex items-center gap-2">
              <ReportButton contentId={post._id} />

              {post.author?._id && (
                <DeleteButton
                  contentOwnerId={post.author._id}
                  contentId={post._id}
                  contentType="post"
                />
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </article>
  );
}

export default Post;
