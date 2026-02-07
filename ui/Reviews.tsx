"use client"
import React, {useRef} from "react";
import RatingInput from "@/components/RatingInput";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Textarea from "@/components/Textarea";
import {useMakeReview} from "@/hooks/products/useMakeReview";

type ReviewType = {
    id: number;
    rating: number;
    comment: string;
    productId: number;
    user: {
        fullName: string;
        email: string;
    };
    userId: number;
    createdAt: Date;
}

interface ReviewProps {
    reviews: ReviewType[]
    productName: string;
    productIdParent: number;
}

const Reviews: React.FC<ReviewProps> = ({ productName, reviews, productIdParent }) => {
    const {
        rating,
        emailState,
        userNameState,
        comment,
        handleSubmit,
        setComment,
        setUserNameState,
        setEmailState,
        setRating
    } = useMakeReview(productName, reviews, productIdParent);
    const userNameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);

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
                    name="fullName"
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

            {reviews.length > 0 && (
                <div className="mt-6">
                    <h2 className="text-lg font-semibold">All Reviews</h2>
                    <ul className="space-y-2 mt-2">
                        {reviews.map((review, index) => (
                            <li key={index} className="p-2 border rounded-md">
                                <h3 className="text-[14px] mb-1">{review.user.fullName}</h3>
                                <p className="text-[12px] mb-1">{review.comment}</p>
                                <RatingInput onChange={()=> {}} value={review.rating}/>
                                <p className="text-[12px]">Reviewed on: {new Date(review.createdAt).toLocaleDateString()}</p>
                            </li>
                        ))
}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Reviews;
