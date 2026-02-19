export interface SkillGroup {
    label: string;
    icon: string; // Material Symbols name
    items: string[];
}

export const skillGroups: SkillGroup[] = [
    {
        label: "Frontend",
        icon: "data_object",
        items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Astro", "Framer Motion"],
    },
    {
        label: "Backend",
        icon: "terminal",
        items: ["Node.js", "PostgreSQL", "Supabase", "Prisma", "GraphQL"],
    },
    {
        label: "Tools",
        icon: "construction",
        items: ["Git", "Figma", "Vercel", "Docker", "Jest"],
    },
];
