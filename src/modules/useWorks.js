import { ref } from 'vue';
// const Infographic = `${import.meta.env.BASE_URL}Vid_Richard_Hana_Infographic_poster.pdf`;
// const Infographicpng = `${import.meta.env.BASE_URL}saint_patrick_day.png`;
const Musikhuset = `${import.meta.env.BASE_URL}musikhuset.png`;
const dexteritos = `${import.meta.env.BASE_URL}dexteritos.png`;
const esbjerg = `${import.meta.env.BASE_URL}esbjerg.png`;
const musihusetvideo = `${import.meta.env.BASE_URL}musikhuset_video.png`;
const wearit = `${import.meta.env.BASE_URL}Wearit.png`;

export const useWorks = () => {

    const works = ref([
        {
            id: 1,
            name: "Small Video Project",
            type: "Video Editing",
            shortdescription: "1-2 minute video editing project for school practice.",
            longdescription: "1-2 minute video editing project for school practice. Re-creation of a well-known TV show clip. The project was made using Adobe Premiere Pro.",
            link: "https://youtu.be/uKGozbEqKQY",
            time: "2026",
            imageURL: dexteritos,
        },
        {
            id: 2,
            name: "Brothers Lionheart Play promotion",
            type: "Video Editing",
            shortdescription:"Promotional video for the Brothers Lionheart play.",
            longdescription:"Promotional video for the Brothers Lionheart play. The video was made using Adobe Premiere Pro, and it was our first semester project in the Multimedia Design course.",
            link: "https://youtu.be/EFHF2TRhe-4",
            time: "2025",
            imageURL: musihusetvideo,
        },
        {
            id: 3,
            name: "Brothers Lionheart Play promotion",
            type: "Web Design",
            shortdescription: "The coding of the video section for the Brothers Lionheart play website.",
            longdescription: "Design of the video section for the Brothers Lionheart play website, and the coding of that section. The website section was coded using HTML and CSS.",
            link: "https://github.com/gergopinter77-lgtm/1st-semester-exam-project-BrotherLionheart",
            time: "2025",
            imageURL: Musikhuset,
        },
        {
            id: 4,
            name: "Welcome to Esbjerg",
            type: "Video Editing",
            shortdescription: "A video about Esbjerg, made for school practice.",
            longdescription: "A video about Esbjerg, made for school practice. The video showcases some of the city's attractions and highlights. The project was made using Adobe Premiere Pro.",
            link: "https://youtu.be/YJp9r2SSCsU",
            time: "2025",
            imageURL: esbjerg,
        },
        // {
        //     id: 8,
        //     name: "Saint Patrick's Day infographic",
        //     type: "Design",
        //     shortdescription: "An infographic about Saint Patrick's Day, made for school practice.",
        //     longdescription: "An infographic about Saint Patrick's Day, made for school practice. It includes information about the holiday, as well as some fun facts and America-specific practices.",
        //     link: Infographic,
        //     time: "2026",
        //     imageURL: Infographicpng,
        // }
        {
            id: 5,
            name: "WearIt Promotional Video",
            type: "Video Editing",
            shortdescription: "School project, 1-2 minute video editing project.",
            longdescription: "Promotional video for our school project, promoting WearIt, a streetwear clothing brand. I took part in the video editing of the project. The project was made using DaVinci Resolve.",
            link: "https://youtu.be/q2l2yRnhzjM",
            time: "2026",
            imageURL: wearit,
        },
        {        //dnd site
            id: 6,
            name: "D&D Character and Campaign Site",
            type: "Coding",
            shortdescription: "School elective project, coding a website for a Dungeons and Dragons campaign.",
            longdescription: "A website for a Dungeons and Dragons campaign, coded using HTML and CSS.",
            link: "https://dndcharathermaker.web.app",
            time: "2026",
            imageURL: wearit,
        },
        {       // vox humana
            id: 7,
        }
    ])


    return{
        works
    }
}
