import { useEffect, useState } from 'react'
import Post from './Post';


export type PostSummary = {
    id: number;
    title: string;
    description: string;
    image_url: string;
    created_at?: string;
}

export type PostDetail = PostSummary & {
    content: string;
};

export default function VnExpress() {
    const [listPost, setListPost] = useState<PostSummary[]>([]);

    useEffect(() => {
        // Goi API lay du lieu bai viet
        fetch("http://localhost/vn_express/get_post.php")
            .then(res => res.json())
            .then((data: PostSummary[]) => setListPost(data));

    }, [])

    return (
        <div>
            <h1>Vn Express</h1>
            <ul>
                {listPost.map((post) => (
                    <Post
                        key={post.id}
                        id={post.id}
                        title={post.title}
                        description={post.description}
                        imageUrl={post.image_url}
                    />
                ))}
            </ul>
        </div>
    )
}
