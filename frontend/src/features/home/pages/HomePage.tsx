import { Link } from "react-router-dom";

const categories = [
    { name: "Venues", value: "venue" },
    { name: "Hotels", value: "hotel" },
    { name: "Catering", value: "caterer" },
    { name: "Photography", value: "photographer" },
    { name: "DJs", value: "dj" },
];

const HomePage = () => {
    return (
        <div>
            <section className="bg-indigo-950 text-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <p className="text-indigo-300 font-medium">
                        PLAN YOUR EVENT WITH EASE
                    </p>

                    <h1 className="text-5xl font-bold max-w-2xl mt-4">
                        Everything you need for your special event.
                    </h1>

                    <p className="text-gray-300 mt-5 max-w-xl">
                        Discover venues, catering, hotels, photographers and more.
                    </p>

                    <Link
                        to="/services"
                        className="inline-block bg-white text-indigo-950 px-6 py-3 rounded-lg mt-8"
                    >
                        Explore services
                    </Link>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold">Explore categories</h2>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
                    {categories.map((category) => (
                        <Link
                            key={category.value}
                            to={`/services?category=${category.value}`}
                            className="border rounded-xl p-6 hover:border-indigo-600"
                        >
                            <h3 className="font-semibold">{category.name}</h3>
                            <p className="text-indigo-600 text-sm mt-2">
                                Explore services →
                            </p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;