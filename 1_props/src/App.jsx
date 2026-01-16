import React from 'react'
import Card from './components/Card'
const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.uBYsSL7JDekYP3VpxWZvYQHaHa?pid=Api&P=0&h=220",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 45,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.9d7jVfTyC98GnJW3eH8VJQHaHa?pid=Api&P=0&h=220",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 60,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.lQ9JvL9Rxhx_s-VKQNEidgHaEK?pid=Api&P=0&h=220",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 50,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.AuggztWv8Hwzt2zjbJcztAHaEK?pid=Api&P=0&h=220",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 42,
    location: "Chennai, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.CJnMgj-ZpoJw9NQChwSU_QHaEK?pid=Api&P=0&h=220",
    companyName: "Netflix",
    datePosted: "4 weeks ago",
    post: "Platform Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Remote"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.zdlEg6NdQO90ZTPa5KHrlAHaHa?pid=Api&P=0&h=220",
    companyName: "Microsoft",
    datePosted: "10 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 55,
    location: "Pune, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.DxO6I1nIpYppxOsGs9bb3gHaHa?pid=Api&P=0&h=220",
    companyName: "Tesla",
    datePosted: "6 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 65,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.zDbJfohjoZkSx8i9gj-bYgHaE0?pid=Api&P=0&h=220",
    companyName: "NVIDIA",
    datePosted: "8 days ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 68,
    location: "Noida, India"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.7FzBf3Kxd0RtNloMTIsMPQHaHa?pid=Api&P=0&h=220",
    companyName: "Uber",
    datePosted: "2 months ago",
    post: "Mobile App Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 35,
    location: "Delhi, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.ocDQ_FjRiIwqT5pOFWCkZwHaEK?pid=Api&P=0&h=220",
    companyName: "LinkedIn",
    datePosted: "3 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 58,
    location: "Bangalore, India"
  }
];
  return (
    <div className='parent'>
      {
        jobOpenings.map(function(elem,idx){
          return <div key = {idx}>
          <Card 
            company= {elem.companyName}
            post = {elem.post}
            Logo = {elem.brandLogo}
            datePosted = {elem.datePosted}
            location = {elem.location}
            tag1 = {elem.tag1}
            tag2 = {elem.tag2}
            pay = {elem.pay}
          />
          </div>
        })
      }
    </div>
  )
}
export default App;
