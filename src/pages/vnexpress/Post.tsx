import type { PostSummary } from "./VnExpress"
import { Link } from "react-router";

type PostProps = {
    id: PostSummary["id"];
    title: PostSummary["title"];
    description: PostSummary["description"];
    imageUrl: PostSummary["image_url"];
};

function Post({ id, title, description, imageUrl }: PostProps) {
    const previewText = description;

    return (
        <li className="post-item">
            <Link
                to={`/vnexpress/${id}`}
                state={{ post: { id, title, description, image_url: imageUrl } }}
                className="post-link"
            >
                <h3 className="post-title">{title}</h3>
                <div className="post-content">
                    <img src={imageUrl} alt={title} />
                    <p>{previewText}</p>
                </div>
            </Link>
        </li>
    )
}

export default Post