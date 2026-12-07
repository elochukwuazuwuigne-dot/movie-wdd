// Wires up the search box in the header.
// With a callback (Search page), it runs the search in place.
// Without one (other pages), it sends the visitor to search.html.
export function initHeaderSearch(onSearch) {
    const input = document.querySelector("#movie-search");
    const button = document.querySelector("#search-btn");

    if (!input || !button) return null;

    const run = () => {
        const query = input.value.trim();

        if (onSearch) {
            onSearch(query);
        } else if (query) {
            window.location.href = `search.html?q=${encodeURIComponent(query)}`;
        }
    };

    button.addEventListener("click", run);

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") run();
    });

    return input;
}