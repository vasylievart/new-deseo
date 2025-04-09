"use client"
import React, { useState, useRef } from "react";
import RatingInput from "@/components/RatingInput";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Textarea from "@/components/Textarea";

interface Review {
    user: string;
    review: string;
    rate: number;
    createdAt: Date;
}



const Reviews: React.FC<{ productName: string; reviews: Review[] }> = ({ productName, reviews }) => {
    const [rating, setRating] = useState<number>(4);
    const [comment, setComment] = useState<string>("");
    const [userNameState, setUserNameState] = useState<string>("");
    const [emailState, setEmailState] = useState<string>("");

    const userNameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Review submitted:", { userName: userNameState, email: emailState, rating, comment });
    };

    return (
        <div className="w-full h-full flex flex-col gap-4 px-60px ">
            <h1 className="text-[18px] font-semibold">Reviews</h1>
            <h3 className="text-text_green text-[12px]">
                Would you like to leave a review about {productName}?
            </h3>

            <form onSubmit={handleSubmit} className="block">
                <Input
                    type="text"
                    value={userNameState}
                    onChange={(value) => setUserNameState(value)}
                    name="userName"
                    placeholder="Name or nickname"
                    className="w-full mb-2"
                    label="User Name"
                    inputRef={userNameRef}
                />

                <Input
                    type="email"
                    value={emailState}
                    onChange={(value) => setEmailState(value)}
                    name="email"
                    placeholder="Email"
                    className="w-full mb-2"
                    label="Email"
                    inputRef={emailRef}
                />
                <Textarea
                    label="Comments"
                    value={comment}
                    onChange= {value => setComment(value)}
                    placeholder="Please leave your review here..."
                    name="review"
                    className="bg-text_beige  text-[12px] w-[500px] h-[250px]"/>

                <RatingInput onChange={setRating} value={rating} />

                <Button type="submit" className="main_button">
                    Submit Review
                </Button>
            </form>

            {/* Display Existing Reviews */}
            {reviews.length > 0 && (
                <div className="mt-6">
                    <h2 className="text-lg font-semibold">All Reviews</h2>
                    <ul className="space-y-2 mt-2">
                        {reviews.map((review, index) => (
                            <li key={index} className="p-2 border rounded-md">
                                <h3 className="text-[14px] mb-1">{review.user}</h3>
                                <p className="text-[12px] mb-1">{review.review}</p>
                                <RatingInput onChange={()=> {}} value={review.rate}/>
                                <p className="text-[12px]">Reviewed on: {new Date(review.createdAt).toLocaleDateString()}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Reviews;

