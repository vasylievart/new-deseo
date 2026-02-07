import React, {useState} from "react";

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

export function useMakeReview(productName: string, reviews: ReviewType[] , productIdParent: number) {
    const [rating, setRating] = useState<number>(4);
    const [comment, setComment] = useState<string>("");
    const [userNameState, setUserNameState] = useState<string>("");
    const [emailState, setEmailState] = useState<string>("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const reviewData = {
            fullName: userNameState,
            email: emailState,
            rating,
            comment,
            productId: productIdParent,
        };

        console.log("Parent product id", productIdParent);

        try {
            const baseUrl = "http://localhost:3000";

            const response = await fetch(`${baseUrl}/api/reviews`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(reviewData),
            });

            const result = await response.json();

            if(response.ok && result.success){
                console.log("Review created:", result.review)
                alert("Thank you for your review!");

                setUserNameState("");
                setEmailState("");
                setComment("");
                setRating(4);
            } else {
                alert("Something went wrong! Please try again!");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred.")
        }
    };

    return  {rating, emailState, userNameState, comment, handleSubmit, setComment, setUserNameState, setEmailState, setRating};
}