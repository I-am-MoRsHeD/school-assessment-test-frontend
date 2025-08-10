import React from "react";
import RegisterSection from "./components/RegisterSection";


const page = () => {
    return (
        <div className="container px-4 md:px-8">
            <div className="flex justify-center items-center h-screen">
                <RegisterSection />
            </div>
        </div>
    );
};

export default page;
