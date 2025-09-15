import { Suspense } from "react";
import PageData from "./PageData"
import { Route, Routes } from "react-router-dom";

const Loader = () => (
    <div
        className={`flex items-center justify-center h-screen `}
    >
        <div
            className={`animate-spin rounded-full h-16 w-16 border-t-4  border-solid shadow-lg`}
        ></div>
        <span
            className={`ml-4  font-semibold text-lg`}
        >
            Loading..
        </span>
    </div>
);


const AppRouter = () => {
    return (
  
            <Suspense fallback={<Loader />}>
                <Routes>
                    {/* ✅ Public normal routes */}
                    {PageData
                        .filter((page) => page.isPublic && !page.MenuLayout)
                        .map((page, index) => (
                            <Route
                                key={index}
                                path={page.path}
                                element={
                                    page.layout ? (
                                        <Layout>
                                            <page.component />
                                        </Layout>
                                    ) : (
                                        <page.component />
                                    )
                                }
                            />
                        ))}

                </Routes>
            </ Suspense>
    )
}

export default AppRouter;