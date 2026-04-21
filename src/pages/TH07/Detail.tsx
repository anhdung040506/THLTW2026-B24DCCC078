import React, { useEffect } from "react";
import { posts } from "./data";

export default ({ id }: any) => {

  const post = posts.find(p => p.id === Number(id));

  if (!post) {
    return <div>Không tìm thấy bài viết</div>;
  }

  useEffect(() => {
    post.views += 1;
  }, [post]);

  const related = posts.filter(p =>
    p.id !== post.id &&
    p.tags.some(t => post.tags.includes(t))
  );

  return (
    <div>

      <h1>{post.title}</h1>

      <div
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <p>Lượt xem: {post.views}</p>

      <h3>Bài liên quan</h3>

      {related.map(r => (
        <div key={r.id}>{r.title}</div>
      ))}

    </div>
  );
};