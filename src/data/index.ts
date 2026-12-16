export const person = {
    name: "Kazi Mahathir Rahman",
    title: "Entrepreneur · AI Researcher · Tech Founder",
    tagline: "Building intelligent systems & AI-driven futures from Dhaka to the world.",
    email: "mahathirmahim73@gmail.com",
    github: "https://github.com/kazimahathir73",
    photo: "https://kazimahathir73.github.io/assets/me_real.png",

    location: "Dhaka, Bangladesh",
    linkedin: "https://www.linkedin.com/in/kazi-mahathir-rahman-121032210/",
    // facebook: "https://www.facebook.com/kazimahathir.rahman/",
    researchgate: "https://www.researchgate.net/profile/Kazi-Rahman-80",
    googlescholar: "https://scholar.google.com/citations?user=st8gnwIAAAAJ&hl=id",
    crunchbase: "https://www.crunchbase.com/person/kazi-mahathir-rahman",
};

export const ventures = [
    /*
    {
        name: "ZynoTech Intelligence",
        role: "Founder",
        since: "February 2026",
        type: "Full-time",
        location: "Dhaka, Bangladesh",
        website: "https://www.zynotech.io/",
        logo: "/images/zynotech.jpeg",
        description:
            "A specialized automation intelligence firm transforming Bangladesh's industrial landscape. Delivers advanced automation services across private, government, and military sectors — empowering organizations with intelligent systems to optimize operations and drive national innovation.",
        tags: ["Automation", "AI Systems", "Defense Tech", "Industrial AI"],
        accent: "#7000ff",
    },
    */
    {
        name: "TalkSign",
        role: "CTO & Co-Founder",
        since: "December 2025",
        type: "Full-time",
        location: "Birmingham, UK",
        website: "https://www.talksign.co/",
        logo: "/images/talksign.png",
        description:
            "A bi-directional AI communication ecosystem dissolving barriers between Deaf and hearing communities. Uses state-of-the-art AI and computer vision for real-time sign language translation via a robust API and AR smart glasses application.",
        tags: ["Computer Vision", "AR", "Sign Language AI", "Accessibility Tech"],
        accent: "#FFD700",
    },
];

export const research = [
    {
        title: "Certified QEC Decoders",
        subtitle: "Certified Training Removes Low-Weight Failures of Neural Quantum Error Correction Decoders",
        summary: "Exhaustively enumerates all one- and two-fault sets in a surface code's detector error model and shows that GNN and NVIDIA pre-decoders fail on specific fault pairs at d=5 and d=7. Certified training, adversarial training with exact enumeration as the inner maximisation, removes all pair failures across seeds.",
        tags: ["Quantum Error Correction", "Graph Neural Networks", "Certified Training", "Quantum Computing"],
        doi: "https://arxiv.org/abs/2612.11630",
        link: "https://arxiv.org/abs/2612.11630",
        code: "https://github.com/ZynoTech-Intelligence/certified-qec-decoders",
        year: "2026",
    },
    {
        title: "OSCToM",
        subtitle: "RL-Guided Adversarial Generation for High-Order Theory of Mind",
        summary: "Presents OSCToM (Observer-Self Conflict Theory of Mind), an approach for modeling nested belief conflicts in LLM-based ToM tasks. Uses reinforcement learning and surrogate models to generate adversarial datasets, achieving 76% accuracy on FANToM.",
        tags: ["Theory of Mind", "LLMs", "Reinforcement Learning", "NLP"],
        doi: "https://arxiv.org/abs/2605.20423v1",
        link: "https://arxiv.org/abs/2605.20423v1",
        year: "2026",
    },
    {
        title: "Speak2Sign3D",
        subtitle: "Spoken English to 3D ASL Animation Pipeline",
        summary:
            "A complete pipeline converting spoken English audio to 3D American Sign Language animations. Leverages OpenAI Whisper for speech recognition, MarianMT for language translation, and a custom 3D animation synthesis engine.",
        tags: ["ASL", "3D Animation", "Whisper", "Computer Vision", "NLP"],
        doi: "https://doi.org/10.48550/arXiv.2507.06530",
        link: "https://doi.org/10.48550/arXiv.2507.06530",
        year: "2025",
        speedup: null,
    },
    {
        title: "TextDiffuser-RL",
        subtitle: "Reinforcement Learning Meets Diffusion for Text-Image Generation",
        summary:
            "Combines reinforcement learning with diffusion models to achieve dramatically improved text rendering in AI-generated images. Achieves 45.67x faster inference than TextDiffuser-2 while maintaining superior quality.",
        tags: ["Diffusion Models", "Reinforcement Learning", "Text-Image Generation", "NLP"],
        doi: "https://doi.org/10.48550/arXiv.2505.19291",
        link: "https://doi.org/10.48550/arXiv.2505.19291",
        year: "2025",
        speedup: "45.67x faster",
    },
];

export const experience = [
    /*
    {
        company: "Zynotech Intelligence",
        role: "Founder",
        period: "Feb 2026 – Present",
        location: "Dhaka, Bangladesh",
        logo: "/images/zynotech.jpeg",
        type: "Founder",
    },
    */
    {
        company: "TalkSign",
        role: "CTO & Co-Founder",
        period: "Dec 2025 – Present",
        location: "Birmingham, UK",
        logo: "/images/talksign.png",
        type: "Founder",
    },
    {
        company: "Cottage Home Care",
        role: "AI & Automation Engineer",
        period: "Oct 2025 – Jan 2026",
        location: "New York, USA (Remote)",
        logo: null,
        type: "Engineer",
    },
    {
        company: "Anton Rx",
        role: "AI Engineer & Consultant",
        period: "Jan 2025 – Sep 2025",
        location: "Florida, USA (Remote)",
        logo: null,
        type: "Engineer",
    },
    {
        company: "CVIS Research Lab, BRAC University",
        role: "Researcher",
        period: "Sep 2023 – Jan 2025",
        location: "Dhaka, Bangladesh",
        logo: null,
        type: "Research",
    },
];

export const skills = [
    "AI Research", "AGI", "Large Language Models", "Generative AI", "Reinforcement Learning", 
    "Computer Vision", "NLP", "PyTorch", "TensorFlow", "Hugging Face", 
    "Full-Stack Development", "Back-End Engineering", "System Architect", "System Analysis",
    "Security Maintenance", "React", "Next.js", "Django", "MongoDB", "MySQL", 
    "Cyber Security", "Network Engineering", "MLOps", "AI Automation", 
    "Python", "JavaScript", "C++", "C"
];

export const news = [
    {
        date: "May 2026",
        title: "Talksign launches AI-powered Palm 1.0 and Echo 1.0",
        body: "Talksign is a bidirectional translation infrastructure that converts speech to sign language in real time across smart glasses, mobile devices, desktops, and third-party apps.",
        tag: "Company Milestone",
        image: "/images/news5.webp",
        link: "https://www.talksign.co/blog/palm-and-echo",
    },
    {
        date: "May 20, 2026",
        title: "Nigerian AI startup Talksign launches real-time sign language translation models",
        body: "Talksign has launched AI-powered models that enables real-time translation between American Sign Language (ASL) and text or speech.",
        tag: "Press",
        image: "/images/news3.png",
        link: "https://techcabal.com/2026/05/20/talksign-launches-ai-powered-palm-1-0-and-echo-1-0/",
    },
    {
        date: "May 2026",
        title: "Talksign launches AI models for real-time sign language translation",
        body: "Talksign launches new AI models designed for real-time sign language translation, further breaking down barriers in communication.",
        tag: "Press",
        image: "/images/news1.png",
        link: "https://www.startupresearcher.com/news/talksign-launches-ai-models-for-real-time-sign-language-translation",
    },
    {
        date: "Feb 16, 2026",
        title: "Talksign launches sign language model converting ASL to speech",
        body: "Talksign-1 foundation model converts ASL to speech/text in under 100ms. It supports 250 signs and works bidirectionally, aiming to bridge the communication gap.",
        tag: "Company Milestone",
        image: "/images/news1.png",
        link: "https://techcabal.com/2026/02/16/talksign-launches-real-time-sign-language-translation-model/",
    },
    {
        date: "Feb 2026",
        title: "Talksign-1: A Nigerian is racing Google to build AI for deaf communication",
        body: "The Condia highlights Kazi's race against tech giants to build an offline-first AI solution for deaf communication, addressing connectivity issues in Africa.",
        tag: "Press",
        image: "/images/news1.png",
        link: "https://thecondia.com/a-nigerian-is-racing-google-to-build-ai-for-deaf-communication/",
    },
];
