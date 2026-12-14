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