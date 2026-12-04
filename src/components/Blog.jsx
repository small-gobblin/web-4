import blogData from "../mockData/blogData";

export const BlogArticle = ({ post, textClassName }) => {
  const { img, date, title, link } = post;

  return (
    <div className="block_content">
      <img className="blog_section__img" src={img.src} alt={img.alt} />
      <div className={textClassName}>
        <p className="date">{date}</p>
        <h2 className="text_article">{title}</h2>
        <a href={link.href} className="link_arcticle">
          {link.title}
        </a>
      </div>
    </div>
  );
};

const Blog = () => {
  const { header, posts } = blogData;
  const [mainPost, ...secondaryPosts] = posts;

  return (
    <>
      <h1 className="title_content_blog">{header}</h1>
      <div className="container_content_blog">
        {mainPost && (
          <div className="left_block_content">
            <BlogArticle post={mainPost} textClassName="block_text_left" />
          </div>
        )}
        <div className="right_block_content">
          {secondaryPosts.map((post, index) => (
            <BlogArticle
              key={index}
              post={post}
              textClassName="block_text_right"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Blog;