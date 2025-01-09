const ImpactGrid = () => {
    const stats = [
        {
            amount: "$250K+",
            title: "Funds Distribution",
            description: "Total Fund allocated for charity initiative"
        },
        {
            amount: "$250K+",
            title: "Funds Distribution",
            description: "Total Fund allocated for charity initiative"
        },
        {
            amount: "$250K+",
            title: "Funds Distribution",
            description: "Total Fund allocated for charity initiative"
        },
        {
            amount: "$250K+",
            title: "Funds Distribution",
            description: "Total Fund allocated for charity initiative"
        },
        {
            amount: "$250K+",
            title: "Funds Distribution",
            description: "Total Fund allocated for charity initiative"
        },
        {
            amount: "$250K+",
            title: "Funds Distribution",
            description: "Total Fund allocated for charity initiative"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-[#0A2157] text-center mb-16">
                Our Impact So Far
            </h1>

            <div className="grid grid-cols-3 divide-y-4 divide-x-4 divide-gray-200  border-gray-200">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="p-8 text-center"
                    >
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold text-[#0A2157]">
                                {stat.amount}
                            </h2>
                            <h3 className="text-[#0A2157] font-medium">
                                {stat.title}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {stat.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImpactGrid;