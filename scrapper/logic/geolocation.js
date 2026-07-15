async function createContext(browser, latitude, longitude) {
    return await browser.newContext({
        geolocation: {
            latitude,
            longitude
        },
        permissions: ["geolocation"]
    });
}

module.exports = { createContext };