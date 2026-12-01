
import domateImage from "../assets/images/domate.jpg";
import taskflowImage from "../assets/images/taskflow.jpg";
import comm_design from "../assets/images/commdesign.png";
import islemist from "../assets/images/isleandmist.jpg";
import coffeeweb from "../assets/images/coffee-web.jpg";
import dilmah from "../assets/images/dilmah.png";
import Newsleter from "../assets/images/newsleter.jpg";
import dockerimage from "../assets/images/docker.jpg";

export const profile = {
    name: 'Pasindu Pramodya',
    initials: 'W.P. Pramodya',
    email: 'pramodya.wp@gmail.com',
    github: 'https://github.com/PramodyaWP-2003',
    linkedin: 'https://www.linkedin.com/in/pasindu-pramodya-0a6017418',
    cv: '/documents/w_p_pramodya_cv_1.pdf',
    photo: '/profile.jpg'
};

export const projects = [
    {
        id: 'isle-mist',
        title: 'Isle & Mist',
        category: 'Web Development',
        description: 'A Sri Lankan travel website exploring modern interface design and responsive React development.',
        tools: ['React'],
        image: islemist,
        repo: 'https://github.com/PramodyaWP-2003/isle-and-mist',
        demo: 'https://isle-and-mist.vercel.app/',
        status: 'Practical Project'
    },

    {
        id: 'domate',
        title: 'DoMate',
        category: 'Mobile Development',
        description: 'A task management mobile application designed in Figma and developed using Java and Android Studio.',
        tools: ['Java', 'Figma', 'Android Studio'],
        image: domateImage,
        repo: 'https://github.com/PramodyaWP-2003/DoMate-ToDo-app',
        demo: 'https://www.figma.com/design/kUwD2ZrO4yDZTTLCiLnYum/Untitled?node-id=01&t=SOHZPgLTpPo4k9Bw-1',
        status: 'Academic Project'
    },

    {
        id: 'taskflow',
        title: 'Taskflow',
        category: 'Web Development',
        description: 'A task/project management board built with MongoDB, Express, React and Node. Boards, lists and cards with drag-and-drop, board membership, and owner/member permissions.',
        tools: ['React', 'Node.js', 'Express.js', 'MongoDB'],
        image: taskflowImage,
        repo: 'https://github.com/PramodyaWP-2003/Taskflow',
        demo: 'https://taskflow-neon-mu.vercel.app/',
        status: 'Full Stack Project'
    },

    {
        id: 'dilmah',
        title: 'Dilmah',
        category: 'Frontend Web Development',
        description: 'A web application frontend designed in Figma and developed using HTML and CSS.',
        tools: ['Figma', 'HTML', 'CSS'],
        image: dilmah,
        repo: 'https://www.figma.com/proto/XHwnnhjClCocyWRaplajM7/Untitled?node-id=0-1&t=hmsmGO2RDb2LZD4c-1',
        demo: 'https://www.figma.com/proto/XHwnnhjClCocyWRaplajM7/Untitled?node-id=0-1&t=hmsmGO2RDb2LZD4c-1',
        status: 'Academic Project'
    },

    {
        id: 'coffee-heaven',
        title: 'Coffee Heaven',
        category: 'Frontend Web Development',
        description: 'A simple cafe website developed using HTML, CSS and JavaScript.',
        tools: ['HTML', 'CSS', 'JavaScript'],
        image: coffeeweb,
        repo: '',
        demo: '',
        status: 'Academic Project'
    },

    {
        id: 'ieee-newsletter',
        title: 'IEEE Sri Lanka — Monthly Newsletter',
        category: 'Graphic Design',
        description: 'A collaborative editorial design project for IEEE Sri Lanka, focused on creating visually engaging monthly magazine-style newsletters. Successfully contributed to two newsletter editions using Canva.',
        tools: [
            'Canva',
            'Editorial Design',
            'Typography',
            'Visual Communication',
            'Team Collaboration'
        ],
        image: Newsleter,
        repo: '',
        demo: '',
        status: 'Ongoing Team Project'
    },

    {
        id: 'creative',
        title: 'Commercial Design Collection',
        category: 'Creative Design',
        description: 'Paid graphic design work including social media posts, logos, labels, banners and covers.',
        tools: ['Photoshop', 'Illustrator'],
        image: comm_design,
        repo: '',
        demo: '',
        status: 'Client Work'
    },

    {
        id: 'docker',
        title: 'Containerization Lab',
        category: 'DevOps',
        description: 'Practical learning in packaging applications with Docker.',
        tools: ['Docker', 'Linux'],
        image: dockerimage,
        repo: '',
        demo: '',
        status: 'Learning Showcase'
    }
];

export const certificates = [
    {
        title: 'Git and GitHub',
        issuer: 'IBM',
        status: 'Completed',
        image: '/certificates/Courseragitandgithub.jpg',
        url: '/certificates/CourseraR0B2Y07WU93H.pdf'
    },

    {
        title: 'Web_Design_for_Beginners_E-Certificate',
        issuer: 'University of Moratuwa',
        status: 'Completed',
        image: '/certificates/we_design_certificate.jpg',
        url: '/certificates/Web_Design_for_Beginners_E-Certificate.pdf'
    },

    {
        title: 'Linux certification programme',
        issuer: 'Provider to be added',
        status: 'In progress',
        image: '',
        url: ''
    },

    {
        title: 'Cloud_Foundations',
        issuer: 'AWS',
        status: 'Completed',
        image: '/certificates/aws-academy-graduate-cloud-foundations-training-bad (1).png',
        url: '/certificates/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260610-31-a0bh44.pdf'
    },

    {
        title: 'Networking Basics',
        issuer: 'Cisco',
        status: 'In progress',
        image: '',
        url: ''
    }
];
