import React from "react";
import LoginSection from "./components/LoginSection";

const page = () => {
    return (
        <div className="container px-4 md:px-8">
            <div className="flex justify-center items-center h-screen">
                <LoginSection />
            </div>
        </div>
    );
};

export default page;
