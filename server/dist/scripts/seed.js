"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../../.env') });
const User_model_1 = require("../models/User.model");
const Category_model_1 = require("../models/Category.model");
const Skill_model_1 = require("../models/Skill.model");
const Proposal_model_1 = require("../models/Proposal.model");
const Agreement_model_1 = require("../models/Agreement.model");
const Session_model_1 = require("../models/Session.model");
const Lesson_model_1 = require("../models/Lesson.model");
const Lecture_model_1 = require("../models/Lecture.model");
const Resource_model_1 = require("../models/Resource.model");
const Notification_model_1 = require("../models/Notification.model");
const Availability_model_1 = require("../models/Availability.model");
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/skillswap';
const seedDatabase = async () => {
    try {
        console.log('Connecting to database...');
        await mongoose_1.default.connect(MONGODB_URI);
        console.log('Connected to MongoDB.');
        // Clear existing data
        console.log('Cleaning up old data...');
        await Promise.all([
            User_model_1.User.deleteMany({}),
            Category_model_1.Category.deleteMany({}),
            Skill_model_1.Skill.deleteMany({}),
            Proposal_model_1.Proposal.deleteMany({}),
            Agreement_model_1.Agreement.deleteMany({}),
            Session_model_1.Session.deleteMany({}),
            Lesson_model_1.Lesson.deleteMany({}),
            Lecture_model_1.Lecture.deleteMany({}),
            Resource_model_1.Resource.deleteMany({}),
            Notification_model_1.Notification.deleteMany({}),
            Availability_model_1.Availability.deleteMany({}),
        ]);
        console.log('Creating Categories...');
        const categoriesData = [
            { name: 'Web Development', slug: 'web-development', icon: 'Code', order: 1 },
            { name: 'Digital Marketing', slug: 'digital-marketing', icon: 'TrendingUp', order: 2 },
            { name: 'Graphic Design', slug: 'graphic-design', icon: 'Palette', order: 3 },
            { name: 'AI & Machine Learning', slug: 'ai-machine-learning', icon: 'Brain', order: 4 },
            { name: 'Video Editing', slug: 'video-editing', icon: 'Video', order: 5 },
            { name: 'Business & Finance', slug: 'business-finance', icon: 'Briefcase', order: 6 },
            { name: 'Languages', slug: 'languages', icon: 'Globe', order: 7 },
        ];
        const categories = await Category_model_1.Category.insertMany(categoriesData);
        const catMap = new Map(categories.map((c) => [c.slug, c._id]));
        console.log('Creating Skills...');
        const skillsData = [
            // Web Dev
            { name: 'WordPress', slug: 'wordpress', category: catMap.get('web-development'), popularity: 95 },
            { name: 'React.js', slug: 'react-js', category: catMap.get('web-development'), popularity: 98 },
            { name: 'HTML & CSS', slug: 'html-css', category: catMap.get('web-development'), popularity: 90 },
            { name: 'Node.js', slug: 'node-js', category: catMap.get('web-development'), popularity: 88 },
            { name: 'JavaScript', slug: 'javascript', category: catMap.get('web-development'), popularity: 96 },
            // Marketing
            { name: 'Social Media Marketing', slug: 'social-media-marketing', category: catMap.get('digital-marketing'), popularity: 94 },
            { name: 'Meta Ads', slug: 'meta-ads', category: catMap.get('digital-marketing'), popularity: 91 },
            { name: 'SEO & Content Strategy', slug: 'seo-content-strategy', category: catMap.get('digital-marketing'), popularity: 89 },
            // Design
            { name: 'Figma UI/UX', slug: 'figma-ui-ux', category: catMap.get('graphic-design'), popularity: 97 },
            { name: 'Adobe Photoshop', slug: 'adobe-photoshop', category: catMap.get('graphic-design'), popularity: 92 },
            // AI
            { name: 'Python Programming', slug: 'python-programming', category: catMap.get('ai-machine-learning'), popularity: 95 },
            { name: 'Machine Learning', slug: 'machine-learning', category: catMap.get('ai-machine-learning'), popularity: 87 },
            // Video
            { name: 'Adobe Premiere Pro', slug: 'adobe-premiere-pro', category: catMap.get('video-editing'), popularity: 86 },
        ];
        const skills = await Skill_model_1.Skill.insertMany(skillsData);
        const skillMap = new Map(skills.map((s) => [s.slug, s._id]));
        console.log('Creating Users...');
        const hashedPassword = await bcryptjs_1.default.hash('Password123!', 12);
        const hashedAdminPassword = await bcryptjs_1.default.hash('AdminPass123!', 12);
        const usersData = [
            {
                email: 'ali@skillswap.com',
                username: 'ali_raza',
                passwordHash: hashedPassword,
                role: 'user',
                profile: {
                    fullName: 'Muhammad Ali',
                    bio: 'Full-stack WordPress and React developer with 4+ years of experience building modern web applications. Excited to learn social media growth strategies and brand building.',
                    location: 'Lahore, Pakistan',
                    timezone: 'Asia/Karachi',
                    languages: ['English', 'Urdu'],
                    experience: 'advanced',
                    profession: 'Web Engineer',
                    education: 'BS Computer Science',
                    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
                    github: 'https://github.com',
                    linkedin: 'https://linkedin.com',
                },
                skillsTeach: [skillMap.get('wordpress'), skillMap.get('react-js'), skillMap.get('html-css')],
                skillsLearn: [skillMap.get('social-media-marketing'), skillMap.get('meta-ads'), skillMap.get('seo-content-strategy')],
                stats: { rating: 4.9, totalReviews: 12, completedExchanges: 4, teachingSessions: 18, learningSessions: 14, responseRate: 98 },
                verification: { email: true, phone: true },
                isProfileComplete: true,
            },
            {
                email: 'ahmed@skillswap.com',
                username: 'ahmed_growth',
                passwordHash: hashedPassword,
                role: 'user',
                profile: {
                    fullName: 'Ahmed Khan',
                    bio: 'Digital marketer specializing in organic Instagram growth, Facebook Ads, and content planning. Eager to master WordPress and create custom landing pages.',
                    location: 'Karachi, Pakistan',
                    timezone: 'Asia/Karachi',
                    languages: ['English', 'Urdu'],
                    experience: 'advanced',
                    profession: 'Performance Marketer',
                    education: 'BBA Marketing',
                    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
                    linkedin: 'https://linkedin.com',
                },
                skillsTeach: [skillMap.get('social-media-marketing'), skillMap.get('meta-ads'), skillMap.get('seo-content-strategy')],
                skillsLearn: [skillMap.get('wordpress'), skillMap.get('react-js')],
                stats: { rating: 4.8, totalReviews: 9, completedExchanges: 3, teachingSessions: 15, learningSessions: 12, responseRate: 95 },
                verification: { email: true, phone: true },
                isProfileComplete: true,
            },
            {
                email: 'sara@skillswap.com',
                username: 'sara_design',
                passwordHash: hashedPassword,
                role: 'user',
                profile: {
                    fullName: 'Sara Ahmed',
                    bio: 'Product Designer with a passion for clean UI and user psychology. Want to learn video editing for YouTube tutorials and Reels.',
                    location: 'Islamabad, Pakistan',
                    timezone: 'Asia/Karachi',
                    languages: ['English', 'Urdu'],
                    experience: 'intermediate',
                    profession: 'UI/UX Designer',
                    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
                },
                skillsTeach: [skillMap.get('figma-ui-ux'), skillMap.get('adobe-photoshop')],
                skillsLearn: [skillMap.get('adobe-premiere-pro')],
                stats: { rating: 5.0, totalReviews: 6, completedExchanges: 2, teachingSessions: 8, learningSessions: 8, responseRate: 100 },
                verification: { email: true, phone: false },
                isProfileComplete: true,
            },
            {
                email: 'usman@skillswap.com',
                username: 'usman_ai',
                passwordHash: hashedPassword,
                role: 'user',
                profile: {
                    fullName: 'Usman Malik',
                    bio: 'Data Scientist working with Python and ML models. Looking to trade AI coding knowledge for Figma UI design.',
                    location: 'Remote',
                    timezone: 'UTC',
                    languages: ['English'],
                    experience: 'expert',
                    profession: 'AI Researcher',
                    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
                },
                skillsTeach: [skillMap.get('python-programming'), skillMap.get('machine-learning')],
                skillsLearn: [skillMap.get('figma-ui-ux')],
                stats: { rating: 4.7, totalReviews: 4, completedExchanges: 1, teachingSessions: 6, learningSessions: 4, responseRate: 90 },
                verification: { email: true, phone: false },
                isProfileComplete: true,
            },
            {
                email: 'admin@skillswap.com',
                username: 'admin',
                passwordHash: hashedAdminPassword,
                role: 'admin',
                profile: {
                    fullName: 'Platform Administrator',
                    bio: 'Official SkillSwap Platform Administrator',
                    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
                },
                skillsTeach: [],
                skillsLearn: [],
                stats: { rating: 5.0, totalReviews: 0, completedExchanges: 0, teachingSessions: 0, learningSessions: 0, responseRate: 100 },
                verification: { email: true, phone: true },
                isProfileComplete: true,
            },
        ];
        const users = await User_model_1.User.insertMany(usersData);
        const userMap = new Map(users.map((u) => [u.username, u._id]));
        console.log('Creating Availability records...');
        const weeklySchedule = [
            { day: 'monday', slots: [{ start: '18:00', end: '21:00' }], isAvailable: true },
            { day: 'wednesday', slots: [{ start: '18:00', end: '21:00' }], isAvailable: true },
            { day: 'friday', slots: [{ start: '19:00', end: '22:00' }], isAvailable: true },
            { day: 'saturday', slots: [{ start: '14:00', end: '18:00' }], isAvailable: true },
        ];
        await Promise.all(users.map((u) => Availability_model_1.Availability.create({ user: u._id, schedule: weeklySchedule, timezone: u.profile?.timezone || 'UTC' })));
        console.log('Creating Sample Proposal & Agreement (Ali ↔ Ahmed)...');
        const aliId = userMap.get('ali_raza');
        const ahmedId = userMap.get('ahmed_growth');
        const proposal = await Proposal_model_1.Proposal.create({
            sender: aliId,
            receiver: ahmedId,
            skillOffered: skillMap.get('wordpress'),
            skillRequested: skillMap.get('social-media-marketing'),
            message: "Hey Ahmed! I noticed you teach Social Media Marketing and want to learn WordPress. I have 4+ years of WordPress experience and would love to exchange 8 sessions with you!",
            sessions: 8,
            sessionDuration: 60,
            preferredDays: ['Monday', 'Friday'],
            preferredTime: '20:00',
            timezone: 'Asia/Karachi',
            status: 'accepted',
        });
        const agreement = await Agreement_model_1.Agreement.create({
            proposal: proposal._id,
            title: 'WordPress Masterclass ↔ Social Media Marketing & Meta Ads',
            terms: 'Both parties agree to complete 8 reciprocal sessions of 60 minutes each over 4 weeks. Lectures and notes will be uploaded after each live class.',
            durationDays: 30,
            meetingProvider: 'manual',
            status: 'active',
            acceptedBy: [aliId, ahmedId],
            startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000),
            participants: [
                {
                    user: aliId,
                    skillToTeach: skillMap.get('wordpress'),
                    skillToLearn: skillMap.get('social-media-marketing'),
                    totalSessions: 8,
                    completedSessions: 6,
                    role: 'initiator',
                },
                {
                    user: ahmedId,
                    skillToTeach: skillMap.get('social-media-marketing'),
                    skillToLearn: skillMap.get('wordpress'),
                    totalSessions: 8,
                    completedSessions: 5,
                    role: 'responder',
                },
            ],
            activityLog: [
                { action: 'agreement_created', user: aliId, timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
                { action: 'user_accepted', user: ahmedId, timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
                { action: 'agreement_activated', user: aliId, timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
            ],
        });
        console.log('Creating Sample Lessons & Lectures...');
        const wpLessons = [
            { agreement: agreement._id, skill: skillMap.get('wordpress'), creator: aliId, lessonNumber: 1, title: 'WordPress Architecture & Local Setup', description: 'Installing Local by Flywheel, understanding WP filesystem and database structure.', isPublished: true },
            { agreement: agreement._id, skill: skillMap.get('wordpress'), creator: aliId, lessonNumber: 2, title: 'Theme Hierarchy & Customizer', description: 'Template files, style.css, functions.php and core theme hooks.', isPublished: true },
            { agreement: agreement._id, skill: skillMap.get('wordpress'), creator: aliId, lessonNumber: 3, title: 'Elementor Pro & Page Building', description: 'Building high-converting landing pages with custom containers and dynamic tags.', isPublished: true },
            { agreement: agreement._id, skill: skillMap.get('wordpress'), creator: aliId, lessonNumber: 4, title: 'WooCommerce Store Setup', description: 'Product types, payment gateways, and checkout customization.', isPublished: true },
        ];
        const createdLessons = await Lesson_model_1.Lesson.insertMany(wpLessons);
        await Lecture_model_1.Lecture.create({
            lesson: createdLessons[0]._id,
            agreement: agreement._id,
            uploader: aliId,
            title: 'Lesson 1: WordPress Core Architecture & Local Development',
            description: 'Full recording covering local installation, database tables, and theme architecture fundamentals.',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            duration: 3600,
            size: 45000000,
            format: 'mp4',
            visibility: 'participants',
            progress: [
                { user: ahmedId, watchedPercent: 100, lastPosition: 3600, completed: true, lastWatched: new Date() },
            ],
        });
        await Resource_model_1.Resource.create({
            agreement: agreement._id,
            uploader: aliId,
            title: 'WordPress Cheatsheet & Template Hierarchy PDF',
            description: 'Quick reference guide for WP template tags and hooks',
            fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            fileType: 'pdf',
            fileName: 'wp_cheatsheet.pdf',
            fileSize: 1024000,
            mimeType: 'application/pdf',
            skill: skillMap.get('wordpress'),
        });
        console.log('Creating Sample Sessions...');
        await Session_model_1.Session.create([
            {
                agreement: agreement._id,
                teacher: aliId,
                learner: ahmedId,
                skill: skillMap.get('wordpress'),
                title: 'WordPress Session 7: Performance Optimization & Caching',
                date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                startTime: '20:00',
                duration: 60,
                timezone: 'Asia/Karachi',
                meetingProvider: 'manual',
                meetingUrl: 'https://meet.google.com/abc-defg-hij',
                status: 'scheduled',
            },
            {
                agreement: agreement._id,
                teacher: ahmedId,
                learner: aliId,
                skill: skillMap.get('social-media-marketing'),
                title: 'SMM Session 6: Meta Ads Retargeting & Custom Audiences',
                date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
                startTime: '20:00',
                duration: 60,
                timezone: 'Asia/Karachi',
                meetingProvider: 'manual',
                meetingUrl: 'https://meet.google.com/xyz-uvwx-rst',
                status: 'scheduled',
            },
        ]);
        await Notification_model_1.Notification.create([
            {
                user: aliId,
                type: 'agreement_accepted',
                title: 'Exchange Agreement Active! 🎉',
                body: 'Ahmed accepted the agreement for WordPress ↔ SMM.',
                actionUrl: `/agreements/${agreement._id}`,
                isRead: false,
            },
            {
                user: ahmedId,
                type: 'session_scheduled',
                title: 'Upcoming Session in 2 Days',
                body: 'Ali scheduled "WordPress Session 7: Performance Optimization"',
                actionUrl: `/agreements/${agreement._id}`,
                isRead: false,
            },
        ]);
        console.log('✅ Demo seed completed successfully!');
        console.log('----------------------------------------------------');
        console.log('Credentials:');
        console.log('Ali (WordPress): ali@skillswap.com / Password123!');
        console.log('Ahmed (SMM):     ahmed@skillswap.com / Password123!');
        console.log('Sara (UI/UX):    sara@skillswap.com / Password123!');
        console.log('Usman (AI):      usman@skillswap.com / Password123!');
        console.log('Admin:           admin@skillswap.com / AdminPass123!');
        console.log('----------------------------------------------------');
        process.exit(0);
    }
    catch (err) {
        console.error('❌ Seed error:', err);
        process.exit(1);
    }
};
seedDatabase();
//# sourceMappingURL=seed.js.map