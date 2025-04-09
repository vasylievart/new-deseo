import React, {useEffect, useState} from 'react';
import LineChartMetric from "@/utils/LineMetricChart";
import ComparativeComponent from "@/components/admin_dashboard/ComparativeComponent";

interface Comment {
    count: number;
    texts: string[];
}

interface Location {
    country: string;
    city: string;
}

interface MetricDataPoint {
    date: string;
    views: number;
    likes: number;
    sales: number;
    sessionTime: number;
    reviews: number;
    comments: Comment;
    rating: number;
    location: Location;
}

const UserActivities = () => {
    const toDay = new Date().toISOString().split("T")[0];
    const [startDate, setStartDate] = useState("2025-01-01");
    const [endDate, setEndDate] = useState(toDay);
    const [activeTab, setActiveTab] = useState<
        "views"
        | "likes"
        | "add-to-cart"
        | "sales"
        | "session-time"
        | "reviews"
        | "comments"
        | "ratings"
        | "location">("views");
    const [metrics, setMetrics] = useState<MetricDataPoint[]>([]);

    {/*
        const filteredViewsData = viewsData.filter(
            (entry) => entry.date >= startDate && entry.date <= endDate
        );
    */}

    useEffect(() => {
        fetch("/example.json")
            .then((response) => response.json())
            .then((json) => {
                if (json.example) {
                    setMetrics(json.example);
                }
            })
            .catch((error) => console.error("Error fetching data", error));
    }, []);

    const filteredMetrics = metrics
        .filter((entry) => entry.date >= startDate && entry.date <= endDate)
        .map((entry) => ({
            date: entry.date,
            value: activeTab === "views"
                ? entry.views
                : activeTab === "likes"
                    ? entry.likes
                    : activeTab === "sales"
                        ? entry.sales
                        : activeTab === "session-time"
                            ? entry.sessionTime
                            : activeTab === "reviews"
                                ? entry.reviews
                                : activeTab === "comments"
                                    ? entry.comments.count
                                    : activeTab === "ratings"
                                        ? entry.rating
                                        : 0, // Default case
        }));

    return (
        <div className="w-full h-full px-[60px]">
            <h1 className="flex flex-row justify-center text-[24px] my-4">
                User Activities
            </h1>
            <div className="flex flex-row">
                <aside className="w-[160px] flex flex-col right-0 ml-4">
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("views")}
                    >
                        Views
                    </a>
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("likes")}
                    >
                        Likes
                    </a>
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("add-to-cart")}
                    >
                        Add To Cart
                    </a>
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("sales")}
                    >
                        Sales
                    </a>
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("session-time")}
                    >
                        Session Time
                    </a>
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("reviews")}
                    >
                        Reviews
                    </a>
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("comments")}
                    >
                        Comments
                    </a>
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("ratings")}
                    >
                        Ratings
                    </a>
                    <a
                        className="p-2 border border-text_green hover:bg-text_green hover:text-text_beige"
                        onClick={() => setActiveTab("location")}
                    >
                        Location
                    </a>
                </aside>
                <div className="w-full flex flex-col gap-4 ml-4 pr-[60px]">
                    <h2 className="flex flex-row justify-center text-[20px]">{
                        activeTab === "views" ? "Views"
                            : activeTab === "likes" ? "Likes"
                                : activeTab === "add-to-cart" ? "Add To Cart"
                                    : activeTab === "sales" ? "Sales"
                                        : activeTab === "session-time" ? "Session Time"
                                            : activeTab === "reviews" ? "Reviews"
                                                : activeTab === "comments" ? "Comment"
                                                    : activeTab === "ratings" ? "Ratings"
                                                        : activeTab === "location" ? "Location" : ""}
                    </h2>

                    <ComparativeComponent
                        data={filteredMetrics}
                        dataLabel={"Views"}
                    />
                    {(activeTab === "comments" || activeTab === "location") && (
                        <div style={{ maxHeight: '150px', overflowY: 'auto' }} className="p-4 border border-text_green rounded-md mt-4">
                            <h3 className="text-lg font-bold">
                                {activeTab === "comments" ? "Comments" : "Locations"}
                            </h3>
                            <ul className="list-disc pl-5">
                                {metrics.flatMap((entry) =>
                                    activeTab === "comments"
                                        ? entry.comments.texts
                                        : activeTab === "location"
                                            ? [`${entry.location.country}, ${entry.location.city}`]
                                            : []
                                ).map((str, index) => (
                                    <li key={index}>{str}</li>
                                ))}
                            </ul>
                        </div>
                    )}


                    <div className="flex gap-4 items-center justify-center mb-4">
                        <label className="text-sm font-semibold bg-text_beige">Start Date:</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="border border-text_green p-2"
                        />
                        <label className="text-sm font-semibold">End Date:</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="border border-text_green p-2"
                        />
                    </div>
                    <LineChartMetric
                        title={`${activeTab} Over Time`}
                        data={filteredMetrics}
                        dataKey="value"
                        unit={activeTab}
                        color="#64B5F6"
                    />
                </div>
            </div>
        </div>
    );
};

export default UserActivities;