import React from 'react'
import './App.css'
import Card from './components/card.jsx'

const App = () => {
  const jobOpenings = [
    {
      brandLogo: "https://tse1.mm.bing.net/th/id/OIP.lQ9JvL9Rxhx_s-VKQNEidgHaEK?pid=Api&P=0&h=180",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Part-time",
      tag2: "Junior Level",
      pay: 4500,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "Backend Engineer",
      tag1: "Full-time",
      tag2: "Senior Level",
      pay: 8000,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://tse1.mm.bing.net/th/id/OIP.955iUJ0gRGJN5c7wIKVU4gHaEK?pid=Api&P=0&h=180",
      companyName: "Apple",
      datePosted: "7 days ago",
      post: "UI/UX Designer",
      tag1: "Part-time",
      tag2: "Junior Level",
      pay: 4000,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://tse1.mm.bing.net/th/id/OIP.y3xqW7Rk3Da2goGn2H0ZLwHaEV?pid=Api&P=0&h=180",
      companyName: "Netflix",
      datePosted: "2 days ago",
      post: "Data Analyst",
      tag1: "Full-time",
      tag2: "Mid Level",
      pay: 6000,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://tse1.mm.bing.net/th/id/OIP.y3xqW7Rk3Da2goGn2H0ZLwHaEV?pid=Api&P=0&h=180",
      companyName: "Google",
      datePosted: "1 day ago",
      post: "Cloud Engineer",
      tag1: "Full-time",
      tag2: "Senior Level",
      pay: 9000,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://tse1.mm.bing.net/th/id/OIP.zq-DhDIq95BIbP8XagovJAHaFj?pid=Api&P=0&h=180",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Software Engineer",
      tag1: "Part-time",
      tag2: "Junior Level",
      pay: 5000,
      location: "Mumbai, India"
    }
  ];

  return (
    <div className='parent'>
      {jobOpenings.map((job, index) => (
        <Card 
          key={index} 
          post={job.post} 
          companyName={job.companyName} 
          brandLogo={job.brandLogo}
          datePosted={job.datePosted}
          tag1={job.tag1}
          tag2={job.tag2}
          pay={job.pay}
          location={job.location}
        />
      ))}
    </div>
  )
}

export default App