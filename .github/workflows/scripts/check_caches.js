export async function getCaches() {
    const response = await fetch(`https://api.github.com/repos/${{ process.env.GH_REPO }}/actions/caches`, {
        headers: {
            Authorization: `Bearer ${{ process.env.GH_REPO }}`,
            "X-GitHub-Api-Version": "2022-11-28",
        },
    });
    const cacheData = await response.json();
    return cacheData;
}

export function checkCache(getCachesResult, cacheKey) {
    /**
     * Loop the cache
     */
    let ltsCache = 0;
    getCachesResult.actions_caches.forEach((cache) => {
        if (String(cache.key).includes(cacheKey)) {
            ltsCache++
        }
    });
    console.log(`Returned cache:\n${JSON.stringify(getCachesResult.actions_caches)}`);
    if (ltsCache === 0) {
        throw new Error(`Could not find LTS cache for ${cacheKey}. Found number of cache: ${ltsCache}`);
    }
    console.log("'oll korrect! (Caches were found successfully).'");
}