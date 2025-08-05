import { useState, useEffect } from 'react'
import appwriteServices from '../appwrite/config'
import { Container, PostCard } from '../components'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const status = useSelector((state) => state.auth.status);

    useEffect(() => {
        setLoading(true);
        appwriteServices.getPosts()
            .then((posts) => {
                if (posts) {
                    setPosts(posts.documents);
                }
            })
            .finally(()=>{
                setLoading(false);
            })
    }, [status])

    if (loading){
        return (
            <div className='w-full py-8 mt-4 text-center'>
                <Container>
                    <div className='flex flex-wrap'>
                        <div className='p-2 w-full'>
                            <h1 className='text-2xl font-bold hover:text-gray-500'>
                                Loading posts ...
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    if (posts.length === 0) {
        if (status) {
            return (
                <div className='w-full py-8 mt-4 text-center'>
                    <Container>
                        <div className='flex flex-wrap'>
                            <div className='p-2 w-full'>
                                <h1 className='text-2xl font-bold hover:text-gray-500'>
                                    Not have any post.
                                </h1>
                                <h2 className='inline-block mt-2 p-1 bg-green-300 rounded-lg hover:bg-green-400 '>
                                    <Link to="/add-post">
                                        Add your Fist Post
                                    </Link>
                                </h2>
                            </div>
                        </div>
                    </Container>
                </div>
            )
        }
        return (
            <div className='w-full py-8 mt-4 text-center'>
                <Container>
                    <div className='flex flex-wrap'>
                        <div className='p-2 w-full'>
                            <h1 className='text-2xl font-bold hover:text-gray-500'>
                                Login to read posts
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}


export default Home