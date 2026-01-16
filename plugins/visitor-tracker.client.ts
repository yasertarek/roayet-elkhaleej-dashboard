export default defineNuxtPlugin(() => {
    if (!process.client) return;

    const config = useRuntimeConfig();
    const apiUrl = config.public.apiBaseUrl;

    window.addEventListener('load', () => {

        // define cookie with proper options (1-day expiration)
        const visited = useCookie('website_visited_today', {
            maxAge: 60 * 60 * 24, // 1 day
        });

        // if cookie already exists -> skip API call
        if (visited.value) return;

        // first-time visit: set cookie flag
        visited.value = '1';

        // send visit tracking request
        $fetch(`track-visit`, {
            method: 'POST',
            baseURL: apiUrl,
            body: {
                url: window.location.href,
                timestamp: new Date().toISOString(),
            },
        }).catch((err) => console.error('Visit tracking failed:', err));
    });
});
