const developers = [
    {
        id: 1,
        name: "Amara Johnson",
        track: "Frontend",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        projects: { completed: 8, ongoing: 2 },
        isAvailable: true,
        mentor: { name: "Sarah Chen", specialty: "React" }
    },
    {
        id: 2,
        name: "Chidi Okafor",
        track: "Backend",
        skills: ["Python", "Django", "SQL"],
        projects: { completed: 5, ongoing: 3 },
        isAvailable: false,
        mentor: { name: "James Udo", specialty: "System Design" }
    },
    {
        id: 3,
        name: "Fatima Hassan",
        track: "Frontend",
        skills: ["HTML", "CSS", "JavaScript", "Vue", "TypeScript"],
        projects: { completed: 10, ongoing: 1 },
        isAvailable: true,
        mentor: null
    },
    {
        id: 4,
        name: "Emeka Nwosu",
        track: "Mobile",
        skills: ["Dart", "Flutter"],
        projects: { completed: 3, ongoing: 1 },
        isAvailable: true,
        mentor: { name: "Femi Adeyemi", specialty: "Mobile Architecture" }
    },
    {
        id: 5,
        name: "Zara Ahmed",
        track: "Backend",
        skills: ["Node.js", "Express", "MongoDB", "GraphQL"],
        projects: { completed: 7, ongoing: 2 },
        isAvailable: true,
        mentor: null
    },
    {
        id: 6,
        name: "Grace Eze",
        track: "Frontend",
        skills: [],
        projects: { completed: 0, ongoing: 0 },
        isAvailable: false,
        mentor: { name: "Sarah Chen", specialty: "React" }
    }
];



/****************************************
 STEP 1: PROFILE CARDS
****************************************/

const buildProfileCard = ({
    name,
    track,
    skills,
    projects,
    isAvailable,
    mentor
}) => {

    const availability = isAvailable
        ? "Available"
        : "Not Available";

    const mentorName =
        mentor?.name ?? "No mentor assigned";

    const skillList =
        skills.length > 0
            ? skills.join(", ")
            : "No skills listed yet";

    return `
****************************************
Name: ${name}
Track: ${track}
Skills: ${skillList}
Projects Completed: ${projects.completed}
Ongoing Projects: ${projects.ongoing}
Status: ${availability}
Mentor: ${mentorName}
****************************************
`;
};

developers.map((developer) =>
    console.log(buildProfileCard(developer))
);


/****************************************
 STEP 2: UNIQUE SKILLS POOL
****************************************/

const uniqueSkills = [
    ...new Set(
        developers.flatMap(
            (developer) => developer.skills
        )
    )
].sort();

console.log(`
****************************************
UNIQUE SKILLS
****************************************
`);

console.log(uniqueSkills);



/****************************************
 STEP 3: TRACK SUMMARY
****************************************/

const uniqueTracks = [
    ...new Set(
        developers.map(
            (developer) => developer.track
        )
    )
];

const trackSummary = uniqueTracks.map((track) => {

    const trackDevelopers = developers.filter(
        (developer) => developer.track === track
    );

    const availableDevelopers = trackDevelopers.filter(
        (developer) => developer.isAvailable
    ).length;

    const totalCompletedProjects =
        trackDevelopers.reduce(
            (total, developer) => {
                return (
                    total +
                    developer.projects.completed
                );
            },
            0
        );

    return `
****************************************
Track: ${track}
Total Developers: ${trackDevelopers.length}
Available Developers: ${availableDevelopers}
Completed Projects: ${totalCompletedProjects}
****************************************
`;
});

trackSummary.forEach((summary) => {
    console.log(summary);
});



/****************************************
 STEP 4: ADD A NEW DEVELOPER
****************************************/

const addDeveloper = (
    developers,
    newDeveloper
) => {
    return [...developers, newDeveloper];
};

const newDeveloper = {
    id: 7,
    name: "Adenuga Willy",
    track: "Frontend",
    skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Vue",
        "TypeScript"
    ],
    projects: {
        completed: 7,
        ongoing: 2
    },
    isAvailable: true,
    mentor: null
};

const updatedDevelopers =
    addDeveloper(
        developers,
        newDeveloper
    );

console.log(`
****************************************
ADD DEVELOPER
****************************************
`);

console.log(
    "Original Length:",
    developers.length
);

console.log(
    "New Length:",
    updatedDevelopers.length
);



/****************************************
 STEP 5: UPDATE A DEVELOPER
****************************************/

const updateDeveloper = (
    id,
    updates
) => {

    return developers.map((developer) => {

        if (developer.id === id) {
            return {
                ...developer,
                ...updates
            };
        }

        return developer;
    });
};

const newDevelopersList =
    updateDeveloper(4, {
        skills: [
            "Dart",
            "Flutter",
            "Firebase"
        ],
        isAvailable: false
    });

console.log(`
****************************************
UPDATED DEVELOPER
****************************************
`);

console.log(
    newDevelopersList.find(
        (developer) => developer.id === 4
    )
);



/****************************************
 STEP 6: MENTOR WORKLOAD
****************************************/

const mentorWorkload =
    developers.reduce((acc, developer) => {

        const mentorName =
            developer.mentor?.name ??
            "Unassigned";

        acc[mentorName] =
            (acc[mentorName] || 0) + 1;

        return acc;

    }, {});

console.log(`
****************************************
MENTOR WORKLOAD
****************************************
`);

console.log(mentorWorkload);



/****************************************
 STEP 7: EXPERIENCE RANKING
****************************************/

const rankedDevelopers =
    [...developers]

        .sort(
            (
                { projects: a },
                { projects: b }
            ) => {

                const totalA =
                    a.completed + a.ongoing;

                const totalB =
                    b.completed + b.ongoing;

                return totalB - totalA;
            }
        )

        .map((developer, index) => {

            const totalProjects =
                developer.projects.completed +
                developer.projects.ongoing;

            const medal =
                index === 0
                    ? "🥇"
                    : index === 1
                    ? "🥈"
                    : index === 2
                    ? "🥉"
                    : "";

            return `
${medal} ${index + 1}. ${developer.name}
Total Projects: ${totalProjects}
`;
        });

console.log(`
****************************************
EXPERIENCE RANKING
****************************************
`);

rankedDevelopers.forEach((rank) => {
    console.log(rank);
});