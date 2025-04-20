export interface Info {
    email: string;
    landing: string;
    featured: string;
    about: {
        location: string;
        hours: string[];
    };
    contact: {
        facebook: string;
        instagram: string;
    };
}

export interface Post {
    description: string;
    tags: string[];
    image: string;
    link: string;
}

export interface Style {
    title: string;
    img: string;
    price: number | null;
    tag: string | null;
    featured: boolean;
    previews: string[];
}

export interface Data {
    info: Info;
    posts: Post[];
    styles: Style[];
}
