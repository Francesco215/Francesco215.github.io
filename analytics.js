// Set only the portfolio's public project token and matching ingestion host.
// Leave the token empty to disable all PostHog requests.
(() => {
    const token = "phc_Bj96edyNGFvqqXibg5aFKAVqX3BAwAQAq6UFwbUUcUcQ";
    const host = "https://eu.i.posthog.com";

    if (!token || location.hostname !== "francesco-sacco.com" ||
        window.top !== window || window.posthog || document.getElementById("portfolio-posthog")) {
        return;
    }

    const section = location.pathname.split("/")[1];
    const project = !section || section === "index.html" ? "home" : section;
    const script = document.createElement("script");
    script.id = "portfolio-posthog";
    script.src = host.replace(".i.", "-assets.i.") + "/static/array.js";
    script.async = true;
    script.onload = () => {
        window.posthog.init(token, {
            api_host: host,
            autocapture: false,
            disable_session_recording: true,
            person_profiles: "never",
            cookieless_mode: "always",
            capture_pageview: false,
            loaded(client) {
                client.register({ project });
                client.capture("$pageview", { project });
            },
        });
    };
    document.head.appendChild(script);
})();
