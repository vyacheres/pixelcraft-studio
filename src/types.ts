/* типы */

export type Category =
    | "Корпоративный сайт"
    | "Интернет-магазин"
    | "Веб-сервис"
    | "Мобильное приложение (PWA)";

export type CategoryColorMap = Record<Category, string>;

export interface Service {
    id: string;
    title: string;
    price: number;
    term: string;
}

export type ServiceUpdate = Partial<Service>;

export interface Project {
    id: number;
    title: string;
    description: string;
    category: Category;
    image: string;
}

export type ProjectPreview = Pick<Project, "id" | "title">;
export type ImmutableProject = Readonly<Project>;

export interface BlogPost {
    id: number;
    title: string;
    date: string;
    text: string;
}

export interface FeedbackForm {
    name: string;
    email: string;
    topic: string;
    message: string;
    agree: boolean;
}

export type FeedbackDraft = Omit<FeedbackForm, "agree">;

export type ThemeName = "light" | "dark";
export type LangName = "ru" | "en";
export type SortMode = "name" | "price";
