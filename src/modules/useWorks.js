import { ref } from 'vue';
// const Infographic = `${import.meta.env.BASE_URL}Vid_Richard_Hana_Infographic_poster.pdf`;
// const Infographicpng = `${import.meta.env.BASE_URL}saint_patrick_day.png`;
const Musikhuset = `${import.meta.env.BASE_URL}musikhuset.png`;
const dexteritos = `${import.meta.env.BASE_URL}dexteritos.png`;
const esbjerg = `${import.meta.env.BASE_URL}esbjerg.png`;
const musihusetvideo = `${import.meta.env.BASE_URL}musikhuset_video.png`;
const wearit = `${import.meta.env.BASE_URL}Wearit.png`;
const dndsite1 = `${import.meta.env.BASE_URL}dndsite1.png`;
const dndsite2 = `${import.meta.env.BASE_URL}dndsite2.png`;

// Each work has:
//  - slug:     unique, lowercase, hyphenated name used in the URL (/work/<slug>). Keep it stable once published.
//  - imageURL: cover image used on the cards.
//  - images:   all images shown in the detail page carousel (add more paths here).
//  - tools:    software / languages used, shown on the detail page.

// Newest year first. Works from the same year keep the order they're written in below,
// and works without a year (unfinished entries) go to the end.
const sortByNewest = (list) => [...list].sort((a, b) => Number(b.time || 0) - Number(a.time || 0));

export const useWorks = () => {

    const works = ref(sortByNewest([
        {
            id: 1,
            slug: "small-video-project",
            name: "Small Video Project",
            type: "Video Editing",
            shortdescription: "1-2 minute video editing project for school practice.",
            longdescription: "1-2 minute video editing project for school practice. Re-creation of a well-known TV show clip. The project was made using Adobe Premiere Pro.",
            slugdescription: "this project was a small exercise in the beginning of the semester, where we had to recreate or create a short 1-2 minute video clip and edit it together withing the span of a few hours. We where doing it as a group project and I was responsible for the video editing part of the project as well as holding the boom microphone.",
            link: "https://youtu.be/uKGozbEqKQY",
            time: "2026",
            imageURL: dexteritos,
            images: [dexteritos],
            tools: ["Adobe Premiere Pro"],
        },
        {
            id: 2,
            slug: "lionheart-promo-video",
            name: "Brothers Lionheart Play promotion",
            type: "Video Editing",
            shortdescription:"Promotional video for the Brothers Lionheart play.",
            longdescription:"Promotional video for the Brothers Lionheart play. The video was made using Adobe Premiere Pro, and it was our first semester project in the Multimedia Design course.",
            slugdescription:"This project was one of our semester projects we worked on for the 1th semester. The project was a website for a play that happened a few months later in Esbjerg. For this part I was doing this promotional video for the Musikhuset, which was a group project where we had to work together to create a promotional video for the play. I was responsible for the video editing part of the project as well as fimling",
            link: "https://youtu.be/EFHF2TRhe-4",
            time: "2025",
            imageURL: musihusetvideo,
            images: [musihusetvideo],
            tools: ["Adobe Premiere Pro"],
        },
        {
            id: 3,
            slug: "lionheart-website",
            name: "Brothers Lionheart Play promotion",
            type: "Web Design",
            shortdescription: "The coding of the video section for the Brothers Lionheart play website.",
            longdescription: "Design of the video section for the Brothers Lionheart play website, and the coding of that section. The website section was coded using HTML and CSS.",
            slugdescription:"This project was one of our semester projects we worked on for the 1th semester. The project was a website for a play that happened a few months later in Esbjerg. For this part I was doing the coding for the video section, which was a group project where we had to work together to create a site for the Brothers Lionheart play. I was responsible for the coding part of the project specifically the video section.",
            link: "https://github.com/gergopinter77-lgtm/1st-semester-exam-project-BrotherLionheart",
            time: "2025",
            imageURL: Musikhuset,
            images: [Musikhuset],
            tools: ["HTML", "CSS"],
        },
        {
            id: 4,
            slug: "welcome-to-esbjerg",
            name: "Welcome to Esbjerg",
            type: "Video Editing",
            shortdescription: "A video about Esbjerg, made for school practice.",
            longdescription: "A video about Esbjerg, made for school practice. The video showcases some of the city's attractions and highlights. The project was made using Adobe Premiere Pro.",
            slugdescription:"This project was one of our semester projects we worked on for the 1th semester. The project was a video about the city of Esbjerg, made for school practice. The video showcases some of the city's attractions and highlights. The project was made using Adobe Premiere Pro.",
            link: "https://youtu.be/YJp9r2SSCsU",
            time: "2025",
            imageURL: esbjerg,
            images: [esbjerg],
            tools: ["Adobe Premiere Pro"],
        },
        // {
        //     id: 8,
        //     slug: "saint-patricks-day-infographic",
        //     name: "Saint Patrick's Day infographic",
        //     type: "Design",
        //     shortdescription: "An infographic about Saint Patrick's Day, made for school practice.",
        //     longdescription: "An infographic about Saint Patrick's Day, made for school practice. It includes information about the holiday, as well as some fun facts and America-specific practices.",
        //     link: Infographic,
        //     time: "2026",
        //     imageURL: Infographicpng,
        //     images: [Infographicpng],
        //     tools: [],
        // }
        {
            id: 5,
            slug: "wearit-promo-video",
            name: "WearIt Promotional Video",
            type: "Video Editing",
            shortdescription: "School project, 1-2 minute video editing project.",
            longdescription: "Promotional video for our school project, promoting WearIt, a streetwear clothing brand. I took part in the video editing of the project. The project was made using DaVinci Resolve.",
            slugdescription:"This project was one of our semester projects we worked on for the entire 3rd semester. The projects was a website all together with promotional campaigns and checkout features and so on. For my part I was doing this promotional video for the play, which was a group project where we had to work together to create a promotional video for the play. I was responsible for the video editing part of the project, and I also helped with the site.",
            link: "https://youtu.be/q2l2yRnhzjM",
            time: "2026",
            imageURL: wearit,
            images: [wearit],
            tools: ["DaVinci Resolve"],
        },
        {        //dnd site
            id: 6,
            slug: "dnd-campaign-site",
            name: "D&D Character and Campaign Site",
            type: "Coding",
            shortdescription: "School elective project, coding a website for a Dungeons and Dragons campaign.",
            longdescription: "A website for a Dungeons and Dragons campaign, coded using HTML and CSS.",
            slugdescription:"This project was one of our semester projects we worked on for the entire 3rd semester. The projects was an exercise in our use of javascript and coding in general. I chose to make the project a website for a Dungeons and Dragons campaign, coded using HTML and Tailwindcss and javascript.",
            link: "https://dndcharathermaker.web.app",
            time: "2026",
            imageURL: dndsite2,
            images: [dndsite2, dndsite1],
            tools: ["HTML", "CSS"],
        },
        // {       // vox humana
        //     id: 7,
        // }
    ]))


    return{
        works
    }
}
