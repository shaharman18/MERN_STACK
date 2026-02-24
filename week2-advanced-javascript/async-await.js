const fetchUserData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const users = [
                { id: 1, name: "Shahid", email: "shahid@gmail.com" },
                { id: 2, name: "Rahul", email: "rahul@gmail.com" },
                { id: 3, name: "Priya", email: "priya@gmail.com" }
            ];
            resolve(users);
        }, 1500);
    });
};

const fetchOrderData = (userId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const orders = {
                1: [
                    { orderId: "ORD101", item: "Laptop", amount: 55000 },
                    { orderId: "ORD102", item: "Mouse", amount: 500 }
                ],
                2: [{ orderId: "ORD201", item: "Keyboard", amount: 1500 }],
                3: [
                    { orderId: "ORD301", item: "Monitor", amount: 12000 },
                    { orderId: "ORD302", item: "Headphones", amount: 2000 },
                    { orderId: "ORD303", item: "Webcam", amount: 3000 }
                ]
            };
            if (orders[userId]) {
                resolve(orders[userId]);
            } else {
                reject("No orders found for user " + userId);
            }
        }, 1000);
    });
};

console.log("--- Using Promises (.then/.catch) ---");

fetchUserData()
    .then((users) => {
        console.log("Users:", users);
        return fetchOrderData(1);
    })
    .then((orders) => {
        console.log("Orders for user 1:", orders);
    })
    .catch((err) => {
        console.error("Error:", err);
    });

const getUsersAndOrders = async () => {
    try {
        console.log("\n--- Using async/await ---");
        console.log("Fetching users...");

        const users = await fetchUserData();
        console.log("Users fetched:", users);

        for (const user of users) {
            const orders = await fetchOrderData(user.id);
            console.log(`Orders for ${user.name}:`, orders);
        }

        console.log("All data fetched successfully!");
    } catch (error) {
        console.error("Error:", error);
    }
};

setTimeout(() => {
    getUsersAndOrders();
}, 3000);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const simulateLoading = async () => {
    console.log("\n--- Loading Simulation ---");
    console.log("Step 1: Connecting to server...");
    await delay(1000);
    console.log("Step 2: Authenticating...");
    await delay(800);
    console.log("Step 3: Fetching data...");
    await delay(1200);
    console.log("Step 4: Done!");
};

setTimeout(() => {
    simulateLoading();
}, 8000);

const fetchMultipleUsers = async () => {
    console.log("\n--- Promise.all Example ---");
    const promises = [fetchOrderData(1), fetchOrderData(2), fetchOrderData(3)];

    try {
        const results = await Promise.all(promises);
        console.log("All orders fetched at once:");
        results.forEach((orders, index) => {
            console.log(`User ${index + 1} orders:`, orders);
        });
    } catch (err) {
        console.error("Error:", err);
    }
};

setTimeout(() => {
    fetchMultipleUsers();
}, 12000);
