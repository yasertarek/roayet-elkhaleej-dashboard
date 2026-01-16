// ~/types/index.ts

export { };

declare global {
    interface Rating {
        comment: string;
        created_at: string;
        id: number;
        order_id: number;
        rating: number;
        user: User
    }

    interface sections {
        hero: {
            type: string;
            title: string;
            subtitle: string;
            description: string;
            background_image: string;
        };
        'group-card': {
            type: string;
            background_image: string;
            group: Array<{
                icon: string;
                title: string;
                content: string;
            }>;
        };
        group: {
            type: string;
            group: Array<{
                subtitle: string;
                title: string;
                body: string;
            }>;
        };
        paragraph: {
            type: string;
            title: string;
            body: Array<{
                title: string;
                content: string;
            }>;
            images: Array<string>;
        }

    }

    interface PagesDataInterface {
        content: {
            sections: sections;
        };
        metrics: {
            'total_clients': number;
            'total_visits': number;
            'total_blogs': number;
        };
        meta_description: string;
        meta_keywords: string;
        meta_title: string;
    }

    interface UserPayloadInterface {
        email: string | null;
        password: string | null;
    }

    interface WebsiteStoreState {
        name: string;
        dashboardPageName: string;
        description: string;
        recentBlogs: Array<Blog> | null;
        featBlogs: Array<Blog> | null;
        recentServices: Array<Service> | null;
        featServices: Array<Service> | null;
        navbar: Array<Navbar> | null;
        languages: Array<languages> | null;
        cats: Array<{ label: string, value: string }> | null;
        dashboardSidebar: boolean;
        sections: sections | null;
    }
    interface HomepageData {
        recentBlogs: Array<Blog> | null;
        featuredBlogs: Array<Blog> | null;
        recentServices: Array<Service> | null;
        featuredServices: Array<Service> | null;
        sections: sections | null;
    }
    interface AppConfig {
        navbar: Array<Navbar> | null;
        languages: Array<languages> | null;
        cats: {
            data: Array<{ name: string, id: string }>;
        } | null;
        phones: Array<{
            number: string;
            type: string;
            is_active: boolean;
        }> | null;
    }
    interface Blog {
        picture: string;
        slug: string;
        createdAt: string;
        user: {
            name: string;
        };
        title: string;
        subtitle: string;
    }
    interface Service {
        picture: string;
        picturePreview: string;
        ordersCount: number;
        medianRating: number;
        totalRating: number;
        ratingMetrics: Array<number>;
        address: string;
        slug: string;
        createdAt: string;
        user: {
            name: string;
        };
        title: string;
        subtitle: string;
        cats: Array<string|number>;
        sections: Array<{
            title: string;
            content: string;
            picture: string | null;
            text: string;
        }>
    }
    interface User {
        id: number;
        name: string;
        email: string;
        role: string | null;
        emailVerfiedAt: string | null;
        profilePicture: string;
        profile_picture: string;
    }
    interface languages {
        id: number;
        code: string;
        name: string;
    }
    interface Navbar {
        id: number;
        order: string;
        link: string;
        translations: Array<{
            title: string;
        }>;
    }

    interface sections {
        header: {
            heading: string;
            phoneText: string;
            phoneNumber: string;
            backgroundImage: string;
        },
        cta: {
            title: string;
            phoneText: string;
            phoneNumber: string;
            whatsappText: string;
            whatsappNumber: string;
            backgroundImage: string;
        },
        about_article_1: [
            {
                link: string | null;
                title: string;
                subtitle: string;
                description: string;
            },
            {
                title: string;
                subtitle: string;
                description: string;
                link: string | null;
            }
        ],
        about_article_2: {
            image: string;
            title: string;
            subtitle: string;
            buttonText: string;
            description: string;
        },
        meta: {
            title: string;
            description: string;
            keywords: string;
            og: {
                title: string;
                description: string;
                image: string;
            }
        },
        testimonials: {
            rates: Array<Rating>;
            title: string;
        }
    }

}