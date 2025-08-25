# News Aggregator

News Aggregator is a React-based web application that fetches and displays news articles using the [NewsAPI](https://newsapi.org/). Users can view top headlines from India, search for specific topics, filter by categories (e.g., Business, Sports, Technology), and load more articles with a "Load More" button. The app features a responsive design with a navigation bar, category filters, and individual news cards.

## Features
- **Top Headlines**: Displays the latest news headlines from India by default.
- **Search Functionality**: Search for news articles using the navbar search bar.
- **Category Filtering**: Filter news by categories via dedicated buttons.
- **Infinite Scroll (Manual)**: Load additional articles with the "Load More" button.
- **Responsive Design**: Optimized for both desktop and mobile views.
- **About Section**: Toggleable "About Us" section in the navbar.

## Tech Stack
- **Frontend**: React, JavaScript, HTML, CSS
- **API**: [NewsAPI](https://newsapi.org/) for news data
- **Tools**: Node.js, npm, Git, Create React App

## Project Structure

news-aggregator/
├── public/
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── CategoryButtons.js
│   │   ├── CategoryButtons.css
│   │   ├── Navbar.js
│   │   ├── Navbar.css
│   │   ├── NewsCard.js
│   │   └── NewsList.js
│   ├── App.js
│   ├── App.css
│   ├── App.test.js
│   ├── index.css
│   ├── index.js
│   ├── logo.svg
│   ├── reportWebVitals.js
│   └── setupTests.js
├── .env
├── .gitignore
├── package.json
└── README.md
text## Getting Started


### Installation
1. **Clone the repository**:
   ```bash
   git clone https://github.com/pritha-012/News-Aggregator.git
   cd news-aggregator

Install dependencies:
bashnpm install

Set up environment variables:

Create a .env file in the project root if not already present.
Add your NewsAPI key:
textREACT_APP_API_KEY=your-newsapi-key-here

Obtain an API key by signing up at NewsAPI.
Ensure .env is listed in .gitignore to avoid committing sensitive data.


Run the development server:
bashnpm start
The app will open at http://localhost:3000.

Build for Production
To create a production build:
bashnpm run build
The optimized files will be output to the build/ directory.
Usage

Browse News: View top headlines from India on the home page.
Search: Enter a keyword in the navbar search bar to find related articles.
Filter by Category: Use the category buttons to filter news content.
Load More: Click "Load More" to fetch additional articles.
About Us: Click the "About Us" button in the navbar to learn more about the app.


Future Improvements

Implement debounced search to optimize API calls.
Add user-friendly error messages for failed fetches.
Include a favorites feature to save articles.
Add dark mode support.
Write unit tests with Jest and React Testing Library.


Acknowledgements

NewsAPI for providing news data.
React and Create React App for the development framework and boilerplate.









 









