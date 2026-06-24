import ThemeGrid from "../features/theme/components/ThemeGrid";

const Home = () => {
    return (
        <div className="p-8">
            <h1 className="mb-8 text-3xl font-bold text-primary">
                Theme Manager
            </h1>

            <ThemeGrid />
        </div>
    );
};

export default Home;