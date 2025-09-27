// Loading or Fetching data in next by using [[ React ]] method => NOT THE BEST WAY

// 'use client';

// import { useEffect, useState } from 'react';

// import NewsList from '@/components/news-list';

// export default function NewsPage() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState();
//   const [news, setNews] = useState();

//   useEffect(() => {
//     async function fetchNews() {
//       setIsLoading(true);
//       const response = await fetch('http://localhost:8080/news');

//       if (!response.ok) {
//         setError('Failed to fetch news.');
//         setIsLoading(false);
//       }

//       const news = await response.json();
//       setIsLoading(false);
//       setNews(news);
//     }

//     fetchNews();
//   }, []);

//   if (isLoading) {
//     return <p>Loading...</p>;
//   }

//   if (error) {
//     return <p>{error}</p>;
//   }

//   let newsContent;

//   if (news) {
//     newsContent = <NewsList news={news} />;
//   }
//   return (
//     <>
//       <h1>News Page</h1>
//       {newsContent}
//     </>
//   );
// }
// -------------------------------------------------------

// Loading or Fetching data by using Next method (directly inside of the componnent) => STANDARD APPROACH when we use Next

// import NewsList from '@/components/news-list';

// export default async function NewsPage() {
//   const response = await fetch('http://localhost:8080/news');

//   if (!response.ok) {
//     throw new Error('Failed to fetch news.');
//   }

//   const news = await response.json();

//   return (
//     <>
//       <h1>News Page</h1>
//       <NewsList news={news} />
//     </>
//   );
// }

// ------------------------------------------------------

// using backend code in Next server component (fetch from source in the root ) => best way if you own the data source or data base

import NewsList from '@/components/news-list';
import { getAllNews } from '@/lib/news';

export default async function NewsPage() {
  const news = await getAllNews();

  return (
    <>
      <h1>News Page</h1>
      <NewsList news={news} />
    </>
  );
}
