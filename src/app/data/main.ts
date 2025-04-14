/*
 * Placeholder data
 * This is a fallback if the JSON file fails to load.
 *
 * TODO: This should be actual data for SEO
 */
export default {
    info: {
        email: "email@example.com",
        landing:
            "There was a problem loading the data! Parturient est massa lacus, ac ut tempor arcu sit dictum. Dignissim lorem consectetur, suspendisse posuere felis feugiat, ultrices metus gravida.",
        featured: "Ut, aliquet blandit a, non hac diam quis fringilla dapibus.",
        about: {
            location:
                "Congue turpis magna vel dolor tempor laoreet pharetra et pharetra. Tortor, in curabitur nullam congue.",
            hours: [
                "Sunday: Closed",
                "Monday: Closed",
                "Tuesday: 9:00am - 5:00pm",
                "Wednesday: 9:00am - 5:00pm",
                "Thursday: 9:00am - 6:00pm",
                "Friday: 9:00am - 5:00pm",
                "Saturday: 9:00am - 5:00pm",
            ],
        },

        contact: {
            facebook: "https://www.facebook.com/",
            instagram: "https://www.instagram.com/",
        },
    },

    posts: [
        {
            description:
                "Recent style we did! orem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus fermentum dignissim magna sed porttitor.",
            tags: ["HairCare", "Beauty"],
            image: "placeholder.jpg",
            link: "https://www.instagram.com/",
        },

        {
            description:
                "Recent style we did! orem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus fermentum dignissim magna sed porttitor.",
            tags: ["StylistApproved"],
            image: "placeholder.jpg",
            link: "https://www.facebook.com/",
        },
    ],

    styles: [
        {
            title: "Hair #1",
            img: "placeholder.jpg",
            price: 25.99,
            tag: "New Arrival",
            featured: true,
            previews: ["placeholder.jpg", "placeholder.jpg"],
        },

        {
            title: "Hair #2",
            img: "placeholder.jpg",
            price: 25.99,
            tag: null,
            featured: true,
            previews: ["placeholder.jpg", "placeholder.jpg"],
        },

        {
            title: "Hair #3",
            img: "placeholder.jpg",
            price: 25.99,
            tag: null,
            featured: true,
            previews: ["placeholder.jpg", "placeholder.jpg"],
        },

        {
            title: "Hair #4",
            img: "placeholder.jpg",
            price: 25.99,
            tag: null,
            featured: false,
            previews: ["placeholder.jpg", "placeholder.jpg"],
        },
    ],
};
