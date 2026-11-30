-- Destructive reset of all article likes and comments.
-- Run this manually in the Supabase SQL Editor.
-- This removes historical likes, visitor likes, all comments (including pending
-- and rejected comments), and anonymous comment rate-limit records.
-- It intentionally leaves article_annotations untouched.

begin;

delete from public.article_user_likes;
delete from public.article_like_handles;
delete from public.article_likes;
delete from public.article_comments;
delete from public.article_comment_rate_limits;

commit;
