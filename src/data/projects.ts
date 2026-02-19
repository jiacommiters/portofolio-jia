export interface Project {
    title: string;
    description: string;
    tech: string[];
    category: string;
    featured: boolean;
    liveUrl?: string;
    githubUrl?: string;
    image: string;
}

export const projects: Project[] = [
    {
        title: "Agenium Dashboard Software",
        description:
            "Managing complex LPG operations with simplicity. A high-performance dashboard designed to streamline logistics and inventory tracking.",
        tech: ["React", "D3.js", "PostgreSQL"],
        category: "SaaS Dashboard",
        featured: true,
        liveUrl: "#",
        githubUrl: "#",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDAMK284hBCIiMvOn-CxXK3UKHtXnuqYNwQxsRUCajMpElSXtMCTRjwAeZ170W4L7QHwVgO-qMaRY6dmYgFoYVrjfhWwcQrz7GL27_3ltWS98qg1LzMxP25iNdvqzpRVjHMu8J8BfDdaXc3r1USPeFPKRReDxbamgMFH1D5d-8MWWcwxkQXberoZNxPNv5olrLdqW_z29h_METNa6h8RDnftpDpaST_YJqXsgcXUKCgDgITnfOP37Y96LTArPuUVe7ARuxpC-3-wwQL",
    },
    {
        title: "Company Profile – Ageenium",
        description:
            "A modern marketing site focusing on brand storytelling and clean visual identity.",
        tech: ["Next.js", "GSAP", "Sanity CMS"],
        category: "Marketing",
        featured: false,
        liveUrl: "#",
        githubUrl: "#",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBmpRwLDhHFtVs8CIkwmLTW_mZq0tACd9qyOgsHzerBsitD51aOTke9lj1a-mxW5SxIZmSxVBPqJYhSKqzslGfntLgQZsybnMrNXujJx4xYWo8R27hxh_DtOeRbxASxEPOmqZyFiNO7H3eimOio3dcNS0DLNQvtJ1HIe-1deJ-BhT102tfYK0dwWBvINm-dUxv9zEqDmK75diGR8WSyGic788X1KxAzk8QaZFyvllv-6qVcpFDbjidwB6YxTCMh-Uz3BTOfgjR-BP8I",
    },
    {
        title: "Inventory Management System",
        description:
            "Custom internal tool built for high-speed scanning and real-time stock updates.",
        tech: ["React", "PWA", "Firebase"],
        category: "Internal Tool",
        featured: false,
        liveUrl: "#",
        githubUrl: "#",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuChHmDGSqQC9Uior0X-s_6sp3pV4RSpGVk5FheZrDS2Dfh3khwHIyOxNxpJRkDMsrRgaSeT2I4hWUZB5zm5C5RgtRAr22xq_-dOv_usRgUYL4OUl2lACUZcpp_zwvsi6i_uAkrOcoTGav6oPXf1yELpmq8U4t6tO1xaic9NHieCVduGKA-Z1ng575jc2xbWzTGaM8wn3XygmAbCou33UcKFUV_zFsEvu4L_SYOf7lYNErZCh9xXXb-xKVUpbU8Ld3E1yvJHe2AXa3si",
    },
];
