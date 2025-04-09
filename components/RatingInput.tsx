"use client";

import { useState } from "react";
import { Star } from "lucide-react";

interface RatingInputProps {
    onChange: (rating: number) => void;
    value?: number;
}

export default function RatingInput({ onChange, value = 0 }: RatingInputProps) {
    const [hover, setHover] = useState<number | null>(null);
    const [rating, setRating] = useState<number>(value);

    const handleClick = (selectedRating: number) => {
        setRating(selectedRating);
        onChange(selectedRating);
    };

    return (
        <div className="flex gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={`w-4 h-4 cursor-pointer transition-colors ${
                        (hover !== null ? hover >= star : rating >= star) ? "text-text_green" : "text-text_green"
                    }`}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(null)}
                    onClick={() => handleClick(star)}
                    strokeWidth={1}
                    fill={hover !== null ? (hover >= star ? "text-text_green" : "none") : rating >= star ? "text-text_green" : "none"}
                />
            ))}
        </div>
    );
}
