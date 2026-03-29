import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import type { PostDetail as PostDetailType, PostSummary } from "./VnExpress";
import "./PostDetail.css";

function PostDetail() {
  const { id } = useParams();
  const location = useLocation();
  const selectedPost = (location.state as { post?: PostSummary } | null)?.post;
  const [post, setPost] = useState<PostDetailType | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<PostSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    setIsLoading(true);
    setError("");

    fetch(`http://localhost/vn_express/get_post.php?id=${id}`)
      .then((res) => res.json())
      .then((data: PostDetailType | null) => {
        if (data?.id) {
          setPost(data);
        } else {
          setError("Khong tim thay bai viet.");
        }
      })
      .catch(() => {
        setError("Khong the tai chi tiet bai viet.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id]);

  useEffect(() => {
    fetch("http://localhost/vn_express/get_post.php")
      .then((res) => res.json())
      .then((data: PostSummary[]) => {
        setRelatedPosts(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setRelatedPosts([]);
      });
  }, []);

  const activePost = post ?? selectedPost;
  const dynamicRelated = relatedPosts
    .filter((item) => String(item.id) !== String(id))
    .slice(0, 4);

  const detailTitle = activePost?.title ?? `Chi tiet bai viet #${id ?? ""}`;
  const detailLead =
    activePost?.description ||
    (post?.content ?? "") ||
    "Noi dung chi tiet bai viet dang duoc cap nhat.";
  const detailImage =
    activePost?.image_url ||
    "https://i1-suckhoe.vnecdn.net/2026/03/29/Anh-chup-Man-hinh-2026-03-29-l-1335-5998-1774751622.png?w=1020&h=0&q=100&dpr=1&fit=crop&s=Lfso_eUFZHMP4QQcTuUqMA";
  const detailContent = post?.content || "";
  const contentParagraphs = detailContent
    .split(/\n+/)
    .map((text) => text.trim())
    .filter(Boolean);

  return (
    <main className="post-detail-page">
      <section className="post-detail-shell">
        <nav className="post-breadcrumb" aria-label="Breadcrumb">
          <Link to="/vnexpress">Suc khoe</Link>
          <span>/</span>
          <Link to="/vnexpress">Tin tuc</Link>
        </nav>

        <header className="post-header">
          <p className="post-date">Chu nhat, 29/3/2026, 12:32 (GMT+7)</p>
          <h1>{detailTitle}</h1>
          <p className="post-lead">{detailLead}</p>
          <div className="post-meta-row">
            <span className="post-author">Le Nga</span>
            <div className="post-actions" role="group" aria-label="Chia se bai viet">
              <a href="https://www.facebook.com/congdongvnexpress" target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href="https://twitter.com/VnEnews" target="_blank" rel="noreferrer">
                X
              </a>
              <button type="button">Luu bai viet</button>
            </div>
          </div>
        </header>

        <div className="post-content-layout">
          <article className="post-main-content">
            <figure className="post-hero">
              <img src={detailImage} alt={detailTitle} />
              <figcaption>{detailTitle}</figcaption>
            </figure>

            {isLoading && !post ? <p>Dang tai noi dung bai viet...</p> : null}
            {error ? <p>{error}</p> : null}
            {!isLoading && !error && contentParagraphs.length === 0 ? <p>{detailLead}</p> : null}
            {contentParagraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
            ))}
          </article>

          <aside className="post-sidebar">
            <div className="sidebar-card">
              <h2>Diem nhan nhanh</h2>
              <ul>
                <li>BA.3.2 dang lan rong tai nhieu quoc gia.</li>
                <li>WHO xep vao nhom bien the can theo doi.</li>
                <li>Chua co bang chung gay benh nang hon.</li>
                <li>Nhom nguy co cao can theo doi suc khoe sat sao.</li>
              </ul>
            </div>
            <div className="sidebar-card">
              <h2>Chuyen muc</h2>
              <Link to="/vnexpress">Suc khoe</Link>
              <Link to="/vnexpress">Y te cong cong</Link>
            </div>
          </aside>
        </div>

        <section className="post-related">
          <h2>Tin lien quan</h2>
          <div className="related-grid">
            {dynamicRelated.map((item) => (
              <Link
                key={item.id}
                className="related-card"
                to={`/vnexpress/${item.id}`}
                state={{ post: item }}
              >
                <img src={item.image_url} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <footer className="post-footer">
          <Link to="/vnexpress" className="back-link">
            Tro lai trang Suc khoe
          </Link>
        </footer>
      </section>
    </main>
  );
}

export default PostDetail;
