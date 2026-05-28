type ParamType = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: ParamType) {
  const { slug } = await params;
  //   const post = await getPost(slug)

  return (
    <div>
      {/* <h1>{post.title}</h1> */}
      {/* <p>{post.content}</p> */}
      <p>slug : {slug}</p>
    </div>
  );
}
