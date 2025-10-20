🧩 Social Media Post Component

This project contains a reusable Social Media Post Component built to display user-generated posts within a social application. It showcases content, creator information, and post interactions such as likes and comments.

🚀 Overview

The Social Media Post Component is designed to render an individual post that includes:

User information (name, profile image)

Caption and image

Location and hashtags

Post creation date

Interaction stats (likes, comments)

Edit option (for the post creator)

This component can be integrated into any React-based project, especially those using Appwrite as a backend.

✨ Features

🧑‍💻 User Information:
Displays the creator’s name, profile picture, and profile link.

🖼️ Post Content:
Renders the caption, attached image, hashtags, and location.

⏱️ Post Metadata:
Shows a human-readable post creation date.

✏️ Edit Option:
Displays an edit button only if the logged-in user is the post creator.

💬 Post Stats:
Displays total likes, comments, and other interactions.

🔗 Navigation Links:
Directs users to the post details page and the creator’s profile.

⚙️ Props
Prop	Type	Description
post	object	Contains post data fields:
├── creator	object or string	Information about the post creator (id, name, imageUrl).
├── caption	string	Text content of the post.
├── imageUrl	string	URL of the image attached to the post.
├── location	string	Location tag related to the post.
├── tags	array	Array of hashtags.
├── $createdAt	string	Date/time when the post was created.
├── $id	string	Unique post ID.
user	object	Logged-in user’s data (used to check edit permissions).
🛠️ Setup Instructions

Follow these steps to set up the project locally:

1️⃣ Clone the repository:

git clone https://github.com/sabrin-cloud/codealpha_tasks.git


2️⃣ Navigate to the project folder:

cd codealpha_tasks/Task1


3️⃣ Install dependencies:

npm install


4️⃣ Create a .env file in the root of your project and add the following:

VITE_APPWRITE_URL=
VITE_APPWRITE_PROJECT_ID=
VITE_APPWRITE_DATABASE_ID=
VITE_APPWRITE_STORAGE_ID=
VITE_APPWRITE_USER_COLLECTION_ID=
VITE_APPWRITE_POST_COLLECTION_ID=
VITE_APPWRITE_SAVES_COLLECTION_ID=


⚠️ Replace each value with your actual Appwrite credentials.

5️⃣ Run the app:

npm run dev

🧠 Tech Stack

React.js

Vite

Appwrite

Tailwind CSS (for styling)

Lucide Icons (optional for icons)


👨‍💻 Author

Sabirin Ibrahim Idow
Intern ID: CA/SE1/12433
CodeAlpha Internship — October 2025
GitHub: https://github.com/sabrin-cloud/codealpha_tasks