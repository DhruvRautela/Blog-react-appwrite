import {useState,useEffect} from 'react'
import appwriteService from '../appwrite/config'
import {PostForm,Container} from '../components'
import {useNavigate,useParams} from 'react-router-dom'


function EditPost() {
    const [post,setPost] = useState(null);
    const {slug} = useParams();
    const {navigate} = useNavigate();
    useEffect(() => {
      appwriteService.getPost(slug).then((post)=>{
        if (post) {
            setPost(post);
        }
      })
    }, [slug,navigate])
    
  return post?(
    <div className='py-8'>
        <Container>
            <PostForm post={post} />
        </Container>
    </div>
  ) : null;
}

export default EditPost
