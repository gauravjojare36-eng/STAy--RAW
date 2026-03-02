export const estimateDeliveryDate = (address: string): string => {
    const metroCities = ['mumbai', 'delhi', 'bangalore', 'chennai', 'kolkata', 'hyderabad', 'pune', 'ahmedabad'];
    const lowerCaseAddress = address.toLowerCase();

    let minDays = 5;
    let maxDays = 7;

    if (metroCities.some(city => lowerCaseAddress.includes(city))) {
        minDays = 3;
        maxDays = 5;
    }

    const getDeliveryDate = (days: number): Date => {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return date;
    };

    const startDate = getDeliveryDate(minDays);
    const endDate = getDeliveryDate(maxDays);

    const formatDate = (date: Date): string => {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
};
