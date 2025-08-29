import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import rajlaxmi from '../assets/Swap.png';
import randhir from '../assets/randhir.png';
import Sidebar from '../components/RajlaxmiSidebar';
import deleteIcon from "../assets/delete.png";
import Star from '../assets/Star.png';
import rajesh from '../assets/rajesh.png'


const FeedbackCard = ({ name, date, text, rating }) => {
    const renderStars = (starRating) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            if (i < starRating) {
                stars.push(
                    <img key={i} src={Star} alt="Star" className="w-3 h-3" />
                );
            } else {
                stars.push(
                    <img key={i} src={Star} alt="Empty Star" className="w-3 h-3" />
                );
            }
        }
        return stars;
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                    <img src={rajesh} alt="Profile" className="w-8 h-8 rounded-full" />
                    <div>
                        <h4 className="font-semibold text-xs text-[#2F3E46] truncate max-w-[80px] sm:max-w-[120px] lg:max-w-[200px]">
                            {name}
                        </h4>
                        <p className="text-gray-500 text-[10px]">{date}</p>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    {renderStars(rating)}
                </div>
            </div>
            <p className="text-gray-600 text-xs mb-3">{text}</p>
            <div className="flex justify-end">
                <button className="bg-[#C5EBAA] text-xs flex px-2 py-1 rounded-sm items-center gap-1">
                    <img src={deleteIcon} alt="Delete" className="w-3 h-3 text-black" />
                    Delete
                </button>
            </div>
        </div>
    );
};


export default function Feedback() {
    const [open, setOpen] = useState(true);

    const feedbacks = [
        { name: "Raj Patel", date: "12 Apr 2025", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", rating: 5 },
        { name: "Raj Patel", date: "12 Apr 2025", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", rating: 5 },
        { name: "Raj Patel", date: "12 Apr 2025", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", rating: 2 },
        { name: "Raj Patel", date: "12 Apr 2025", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", rating: 5 },
        { name: "Raj Patel", date: "12 Apr 2025", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", rating: 5 },
        { name: "Raj Patel", date: "12 Apr 2025", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", rating: 5 },
        { name: "Raj Patel", date: "12 Apr 2025", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", rating: 5 },
        { name: "Raj Patel", date: "12 Apr 2025", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", rating: 5 },
    ];


    return (
       <div className="flex w-full h-screen">
              <Sidebar open={open} setOpen={setOpen} />
            <div className="flex-1 p-6 overflow-y-auto scrollbar-hidden bg-[#FEFBE9]">
                       {/* Header Section */}
                       <div className="flex flex-col">
                           <div className="flex items-center justify-end gap-2 px-2  bg-[#FEFBE9] flex-wrap">
                               <Link to='/Gauswarn_Dashboard'
                                   className="flex items-center gap-1 bg-[#4B2E2E] text-white px-2 py-1 rounded-md hover:bg-[#3a2222] text-xs sm:text-sm">
                                   <img src={rajlaxmi} alt="Gauswarn_Dashboard" className="w-4 h-4" />
                                   Gauswarn Dashboard
                               </Link>
                               <div className="flex items-center gap-1 cursor-pointer">
                                   <img
                                       src={randhir}
                                       alt="Admin"
                                       className="w-6 h-6 rounded-full object-cover"
                                   />
                                   <span className="font-medium text-xs hidden sm:inline">Randhir Kumar</span>
                               </div>
                           </div>
                       </div>
       

                {/* Feedback Section */}
                <div className="p-3 pt-8 rounded-b-lg grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {feedbacks.map((feedback, index) => (
                        <FeedbackCard
                            key={index}
                            name={feedback.name}
                            date={feedback.date}
                            text={feedback.text}
                            rating={feedback.rating}
                        />
                    ))}
                </div>
            </div>
        </div>

    );
}















