export async function sendGetRequestToURL(url, extraHeaders) {
    const header = new Headers();
    header.append('Content-Type', 'application/json');

    if (extraHeaders !== null && typeof extraHeaders !== "undefined") {
        extraHeaders.forEach(([name, value]) => {
           header.append(name, value);
        });
    }

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: header
        });
        if (!response.ok && response.status !== 404) {
            console.error(`Response status: ${response.status}`);
            return [];
        }
        const result = await response.json();
        return result;
    } catch (error) {
        if (error instanceof Error) {
            console.error(`Caught an unexpected error: ${error.message}`);
        }
        return [];
    }
}