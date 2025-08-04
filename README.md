React Appwrite Blog
=====================

A modern, full-stack blog application built with React.js for the frontend, powered by Appwrite as a backend-as-a-service (BaaS), and designed with Tailwind CSS. This project demonstrates robust user authentication, CRUD operations for blog posts, and rich text editing capabilities.

Table of Contents
-----------------

*   [Features](https://www.google.com/search?q=#features)
    
*   [Tech Stack](https://www.google.com/search?q=#tech-stack)
    
*   [Getting Started](https://www.google.com/search?q=#getting-started)
    
    *   [Prerequisites](https://www.google.com/search?q=#prerequisites)
        
    *   [Appwrite Setup](https://www.google.com/search?q=#appwrite-setup)
        
    *   [Project Setup](https://www.google.com/search?q=#project-setup)
        
*   [Project Structure](https://www.google.com/search?q=#project-structure)
    
*   [Core Functionalities Explained](https://www.google.com/search?q=#core-functionalities-explained)
    
    *   [Authentication (Appwrite Auth)](https://www.google.com/search?q=#authentication-appwrite-auth)
        
    *   [Post Management (CRUD)](https://www.google.com/search?q=#post-management-crud)
        
    *   [Rich Text Editor (TinyMCE)](https://www.google.com/search?q=#rich-text-editor-tinymce)
        
    *   [Image Handling (Appwrite Storage)](https://www.google.com/search?q=#image-handling-appwrite-storage)
        
    *   [State Management (Redux Toolkit)](https://www.google.com/search?q=#state-management-redux-toolkit)
        
    *   [Routing (React Router DOM)](https://www.google.com/search?q=#routing-react-router-dom)
        
*   [Known Issues / Troubleshooting](https://www.google.com/search?q=#known-issues--troubleshooting)
    
*   [Contributing](https://www.google.com/search?q=#contributing)
    
*   [License](https://www.google.com/search?q=#license)
    

Features
--------

*   **User Authentication:** Secure user registration, login, and logout functionalities powered by Appwrite Auth.
    
*   **Post Creation:** Authenticated users can create new blog posts with a title, slug, rich content, featured image, and status.
    
*   **Rich Text Editor:** Integrated TinyMCE for a powerful and intuitive content creation experience.
    
*   **Dynamic Slugs:** Automatic generation of URL-friendly slugs based on post titles, with manual override capability.
    
*   **Post Viewing:** Display individual blog posts with their content and featured images.
    
*   **All Posts View:** Browse a list of all active blog posts.
    
*   **Post Editing:** Authors can edit their existing blog posts.
    
*   **Post Deletion:** Authors can delete their own blog posts.
    
*   **Featured Image Uploads:** Seamless image uploads to Appwrite Storage for blog post thumbnails.
    
*   **Responsive Design:** Styled with Tailwind CSS for a mobile-first approach.
    
*   **Centralized State Management:** Utilizes Redux Toolkit for predictable state management of user authentication.
    

Tech Stack
----------

*   **Frontend:**
    
    *   React.js
        
    *   Tailwind CSS (for styling)
        
    *   React Router DOM (for routing)
        
    *   Redux Toolkit (for global state management)
        
    *   TinyMCE (for rich text editing)
        
*   **Backend as a Service (BaaS):**
    
    *   Appwrite
        
        *   Appwrite Authentication
            
        *   Appwrite Databases (for posts)
            
        *   Appwrite Storage (for featured images)
            
*   **Development Tools:**
    
    *   Vite (for fast development server and build)
        

Getting Started
---------------

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Before you begin, ensure you have the following installed:

*   Node.js (v18.x or higher recommended)
    
*   npm (comes with Node.js) or Yarn
    
*   Git
    

### Appwrite Setup

1.  **Install Appwrite:**
    
    *   Follow the official Appwrite documentation to install Appwrite (Docker installation is recommended for local development). [Appwrite Installation Guide](https://appwrite.io/docs/installation)
        
    *   Alternatively, you can use Appwrite Cloud.
        
2.  **Create an Appwrite Project:**
    
    *   Once Appwrite is running, navigate to your Appwrite Console (usually http://localhost).
        
    *   Create a new project (e.g., "Awesome Blog"). Make note of your **Project ID**.
        
3.  **Set up Database and Collection:**
    
    *   Go to **Databases** in your Appwrite Console.
        
    *   Create a new Database (e.g., "BlogDB"). Make note of your **Database ID**.
        
    *   Inside your new Database, create a Collection (e.g., "Posts"). Make note of your **Collection ID**.
        
    *   Add the following **Attributes** to your "Posts" Collection. Mark them as Required as indicated:
        
        *   title (String, Required)
            
        *   slug (String, Required, Unique)
            
        *   content (String, Required)
            
        *   featuredImage (String, Required) - _Store the File ID here._
            
        *   status (String, Required) - _e.g., "active", "inactive"_
            
        *   userId (String, Required) - _To link posts to users._
            
    *   Set **Collection Permissions**:
        
        *   **Create Documents:** Select users (authenticated users can create posts).
            
        *   **Read Documents:** Select any (or users if you want posts visible only to logged-in users).
            
        *   **Update Documents:** Select users (or specific users via role management, e.g., role:member).
            
        *   **Delete Documents:** Select users (or specific users).
            
4.  **Set up Storage Bucket:**
    
    *   Go to **Storage** in your Appwrite Console.
        
    *   Create a new Bucket (e.g., "PostImages"). Make note of your **Bucket ID**.
        
    *   Set **Bucket Permissions**:
        
        *   **Create Files:** Select users (authenticated users can upload images).
            
        *   **Read Files:** **Crucially, set this to any** if your images are public, or users if only logged-in users should see them.
            
        *   **Update Files:** Select users.
            
        *   **Delete Files:** Select users.
            
    *   **Disable/Enable File Security:** For ease of development, you might temporarily disable "File Security" in your bucket settings, but remember to re-enable it for production.
        
5.  **Enable Anonymous Login (Optional for quick testing):**
    
    *   Go to **Auth** -> **Settings** -> **Providers**.
        
    *   Enable "Anonymous" if you want to test some features without full user registration, but keep in mind proper user authentication is recommended.
        

### Project Setup

1.  Bashgit clone https://github.com/YOUR\_USERNAME/YOUR\_REPO\_NAME.gitcd YOUR\_REPO\_NAME
    
2.  Bashnpm install# oryarn install
    
3.  VITE\_APPWRITE\_URL=YOUR\_APPWRITE\_ENDPOINT # e.g., https://cloud.appwrite.io/v1 or http://localhost/v1VITE\_APPWRITE\_PROJECT\_ID=YOUR\_APPWRITE\_PROJECT\_IDVITE\_APPWRITE\_DATABASE\_ID=YOUR\_APPWRITE\_DATABASE\_IDVITE\_APPWRITE\_COLLECTION\_ID=YOUR\_APPWRITE\_COLLECTION\_IDVITE\_APPWRITE\_BUCKET\_ID=YOUR\_APPWRITE\_BUCKET\_IDVITE\_TINYMCE\_API\_KEY=YOUR\_TINYMCE\_API\_KEY # Get this from tiny.cloud
    
    *   **YOUR\_APPWRITE\_ENDPOINT**: This is usually https://cloud.appwrite.io/v1 for Appwrite Cloud, or http://localhost/v1 if self-hosting.
        
    *   **YOUR\_TINYMCE\_API\_KEY**: Sign up at [tiny.cloud](https://www.tiny.cloud/) to get a free API key for your TinyMCE editor.
        
4.  Bashnpm run dev# oryarn devThe application should now be running at http://localhost:5173 (or another port specified by Vite).
    


Core Functionalities Explained
------------------------------

### Authentication (Appwrite Auth)

*   **User Registration & Login:** Utilizes Appwrite's built-in authentication services (account.create, account.createEmailSession) to manage user accounts securely.
    
*   **Session Management:** Appwrite automatically handles session tokens and persistence. The frontend integrates with this by checking appwriteService.getCurrentUser() on app load to maintain login status.
    
*   **Redux Integration:** The store/authSlice.js manages the global authentication state (logged in/out, user data) and updates the UI accordingly, ensuring that appwriteService calls are made with the correct authentication context.
    

### Post Management (CRUD)

*   **PostForm Component:** A central form for both creating new posts (AddPost.jsx) and editing existing ones (EditPost.jsx).
    
    *   It intelligently switches between appwriteService.createPost and appwriteService.updatePost based on whether a post object is passed as a prop.
        
*   **Appwrite Databases:** All post data (title, content, slug, status, userId, featuredImage ID) is stored in a dedicated Appwrite Collection.
    
*   **Data Flow:** Uses react-hook-form for efficient form state management and validation, connected to Appwrite through the appwriteService wrapper.
    

### Rich Text Editor (TinyMCE)

*   **RTE.jsx Component:** Encapsulates the TinyMCE editor for use within the PostForm.
    
*   **Controller from react-hook-form:** Essential for integrating TinyMCE (a non-native input) with react-hook-form. The Controller acts as a bridge, translating TinyMCE's onEditorChange events into the onChange format expected by react-hook-form and providing initial content via defaultValue.
    
*   **API Key:** Requires a TinyMCE API key to enable its full functionality and remove branding.
    

### Image Handling (Appwrite Storage)

*   **appwriteService.uploadFile():** Handles uploading featured images to the configured Appwrite Storage bucket.
    
*   **Permissions:** Crucially, when uploading, public read permissions (\['read("any")'\]) are set to ensure the images are viewable on the public blog posts.
    
*   **appwriteService.getFileView():** Generates a direct URL for displaying the stored image. This relies on the file having appropriate read permissions.
    
*   **Database Link:** The $id of the uploaded file is stored in the featuredImage attribute of the corresponding post document in the database, linking the image to the post.
    

### State Management (Redux Toolkit)

*   Manages the global authentication status (isLoggedIn, userData).
    
*   useSelector is used to access the authentication state across components (e.g., PostForm to get userData.$id).
    
*   useDispatch is used to trigger login and logout actions based on Appwrite's session status.
    

### Routing (React Router DOM)

*   Handles client-side navigation between different pages (Home, All Posts, Post Detail, Login, Signup, Add Post, Edit Post).
    
*   Uses createBrowserRouter for robust routing configuration.
    
*   Ensures correct navigation paths using absolute links (/post/:id) to prevent relative path issues.
    

Known Issues / Troubleshooting
------------------------------

*   **TinyMCE "Finish setting up" / "Add API Key" prompt:** Ensure VITE\_TINYMCE\_API\_KEY is set correctly in your .env file from tiny.cloud.
    
*   **Image Not Showing / 404 Not Found / Unauthorized errors:**
    
    *   Verify appwriteBucketId in conf/conf.js matches your Appwrite Storage Bucket ID.
        
    *   Ensure that the uploadFile method in appwrite/config.js sets \['read("any")'\] (or \['read("users")'\] if restricted) permissions during file upload.
        
    *   Check individual file permissions in Appwrite Console for already uploaded files and manually set read("any") if needed.
        
    *   Confirm your Appwrite SDK client in appwrite/config.js is aware of the logged-in user's session (as described in "Core Functionalities / Authentication").
        
*   **Invalid document structure: Missing required attribute "featuredImage":**
    
    *   This happens if you try to create a post without selecting an image, and featuredImage is a required attribute in your Appwrite database collection schema.
        
    *   Ensure you select an image when creating a new post. The PostForm should include client-side validation for this.
        
*   **Navigation issues (e.g., /all-posts/post/id instead of /post/id):**
    
    *   Ensure all Link components () use absolute paths (starting with /) for consistent navigation, e.g., .
        

Contributing
------------

Feel free to fork this repository, open issues, and submit pull requests. Any contributions are welcome!

License
-------

This project is licensed under the [MIT License](https://www.google.com/search?q=LICENSE) - see the LICENSE file for details.