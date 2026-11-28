/**
 * UAP CSE Batch 54 (Section B) - Professional Web Platform
 * Features:
 * 1. Real-time Live Search & Multi-criteria Filtering
 * 2. vCard / .vcf Contact Exporter (Individual & Batch All Contacts)
 * 3. Class Analytics & Demographic Visual Directory
 * 4. Virtual Digital Student ID Card Badge View
 * 5. Gmail Direct Web Compose & Desktop Mail Support
 */

// Embedded fallback list (matches students.json)
const fallbackStudents = [
    {
        "id": 1,
        "name": "Abu Rafi Md.Mostak Hossain Fahim",
        "nickname": "Fahim",
        "roll": "59",
        "registrationId": "23101059",
        "email": "23101059@uap-bd.edu",
        "mobile": "01763198913",
        "emergencyContact": "01999359491",
        "hometown": "Pabna",
        "bloodGroup": "B+",
        "photo": "Photo/default-student.svg",
        "bio": "CSE Batch 54, Section B • Roll 59"
    },
    {
        "id": 2,
        "name": "Shirin Akter",
        "nickname": "Shirin",
        "roll": "56",
        "registrationId": "23201056",
        "email": "23201056@uap-bd.edu",
        "mobile": "01609009180",
        "emergencyContact": "01716569691",
        "hometown": "Noakhali",
        "bloodGroup": "B+",
        "photo": "Photo/2.png",
        "bio": "CSE Batch 54, Section B • Roll 56"
    },
    {
        "id": 3,
        "name": "Rita Akhter",
        "nickname": "Rita",
        "roll": "57",
        "registrationId": "23201057",
        "email": "23201057@uap-bd.edu",
        "mobile": "01796195673",
        "emergencyContact": "",
        "hometown": "Barisal",
        "bloodGroup": "",
        "photo": "Photo/3.png",
        "bio": "CSE Batch 54, Section B • Roll 57"
    },
    {
        "id": 4,
        "name": "Jannatun Naeem Mona",
        "nickname": "Mona",
        "roll": "58",
        "registrationId": "23201058",
        "email": "23201058@uap-bd.edu",
        "mobile": "01552409073",
        "emergencyContact": "01815033155",
        "hometown": "Kushtia",
        "bloodGroup": "O+",
        "photo": "Photo/4.png",
        "bio": "CSE Batch 54, Section B • Roll 58"
    },
    {
        "id": 5,
        "name": "Labiba Rahman Nadi",
        "nickname": "Nadi",
        "roll": "59",
        "registrationId": "23201059",
        "email": "23201059@uap-bd.edu",
        "mobile": "01572036942",
        "emergencyContact": "01911867970",
        "hometown": "Dhaka",
        "bloodGroup": "O+",
        "photo": "Photo/5.png",
        "bio": "CSE Batch 54, Section B • Roll 59"
    },
    {
        "id": 6,
        "name": "Md. Hasanul Mobin",
        "nickname": "Mobin",
        "roll": "60",
        "registrationId": "23201060",
        "email": "23201060@uap-bd.edu",
        "mobile": "01783714164",
        "emergencyContact": "0721590205",
        "hometown": "Chapai Nawabganj",
        "bloodGroup": "B+",
        "photo": "Photo/6.png",
        "bio": "CSE Batch 54, Section B • Roll 60"
    },
    {
        "id": 7,
        "name": "Zakeria Abrar",
        "nickname": "Zakeria",
        "roll": "61",
        "registrationId": "23201061",
        "email": "23201061@uap-bd.edu",
        "mobile": "01401545598",
        "emergencyContact": "",
        "hometown": "Comilla",
        "bloodGroup": "",
        "photo": "Photo/7.png",
        "bio": "CSE Batch 54, Section B • Roll 61"
    },
    {
        "id": 8,
        "name": "MD. Fataharul Islam",
        "nickname": "MD.",
        "roll": "62",
        "registrationId": "23201062",
        "email": "23201062@uap-bd.edu",
        "mobile": "01675453136",
        "emergencyContact": "01924117715",
        "hometown": "Lakshmipur",
        "bloodGroup": "O+",
        "photo": "Photo/8.png",
        "bio": "CSE Batch 54, Section B • Roll 62"
    },
    {
        "id": 9,
        "name": "Farhana Tahsin Bonny",
        "nickname": "Bonny",
        "roll": "63",
        "registrationId": "23201063",
        "email": "23201063@uap-bd.edu",
        "mobile": "01903977884",
        "emergencyContact": "",
        "hometown": "Pabna",
        "bloodGroup": "",
        "photo": "Photo/9.png",
        "bio": "CSE Batch 54, Section B • Roll 63"
    },
    {
        "id": 10,
        "name": "Samia Anjum Nidhi",
        "nickname": "Nidhi",
        "roll": "64",
        "registrationId": "23201064",
        "email": "23201064@uap-bd.edu",
        "mobile": "01400645551",
        "emergencyContact": "01720183957",
        "hometown": "Nilphamari",
        "bloodGroup": "A+",
        "photo": "Photo/10.png",
        "bio": "CSE Batch 54, Section B • Roll 64"
    },
    {
        "id": 11,
        "name": "Md Jubair Bin Hasan",
        "nickname": "Md",
        "roll": "65",
        "registrationId": "23201065",
        "email": "23201065@uap-bd.edu",
        "mobile": "01793619087",
        "emergencyContact": "01969839127",
        "hometown": "Sirajganj",
        "bloodGroup": "A+",
        "photo": "Photo/11.png",
        "bio": "CSE Batch 54, Section B • Roll 65"
    },
    {
        "id": 12,
        "name": "Annotoma Mirdha",
        "nickname": "Annotoma",
        "roll": "67",
        "registrationId": "23201067",
        "email": "23201067@uap-bd.edu",
        "mobile": "01814643703",
        "emergencyContact": "",
        "hometown": "Narsingdi",
        "bloodGroup": "",
        "photo": "Photo/12.png",
        "bio": "CSE Batch 54, Section B • Roll 67"
    },
    {
        "id": 13,
        "name": "Jobair Ahmed",
        "nickname": "Jobair",
        "roll": "69",
        "registrationId": "23201069",
        "email": "23201069@uap-bd.edu",
        "mobile": "01717228665",
        "emergencyContact": "",
        "hometown": "Gaibandha",
        "bloodGroup": "",
        "photo": "Photo/13.png",
        "bio": "CSE Batch 54, Section B • Roll 69"
    },
    {
        "id": 14,
        "name": "Sadiya Akter Seba",
        "nickname": "Seba",
        "roll": "70",
        "registrationId": "23201070",
        "email": "23201070@uap-bd.edu",
        "mobile": "01854926642",
        "emergencyContact": "",
        "hometown": "Dhaka",
        "bloodGroup": "",
        "photo": "Photo/14.png",
        "bio": "CSE Batch 54, Section B • Roll 70"
    },
    {
        "id": 15,
        "name": "Sadia Yesmin",
        "nickname": "Sadia",
        "roll": "71",
        "registrationId": "23201071",
        "email": "23201071@uap-bd.edu",
        "mobile": "01708550293",
        "emergencyContact": "01763703924",
        "hometown": "Satkhira",
        "bloodGroup": "A+",
        "photo": "Photo/15.png",
        "bio": "CSE Batch 54, Section B • Roll 71"
    },
    {
        "id": 16,
        "name": "Md. Naziz Al Sayem",
        "nickname": "Naziz",
        "roll": "72",
        "registrationId": "23201072",
        "email": "23201072@uap-bd.edu",
        "mobile": "01833881131",
        "emergencyContact": "",
        "hometown": "Jamalpur",
        "bloodGroup": "",
        "photo": "Photo/16.png",
        "bio": "CSE Batch 54, Section B • Roll 72"
    },
    {
        "id": 17,
        "name": "Nafisa Tabassum Maria",
        "nickname": "Maria",
        "roll": "73",
        "registrationId": "23201073",
        "email": "23201073@uap-bd.edu",
        "mobile": "01407906493",
        "emergencyContact": "01915357350",
        "hometown": "Sherpur",
        "bloodGroup": "A+",
        "photo": "Photo/17.png",
        "bio": "CSE Batch 54, Section B • Roll 73"
    },
    {
        "id": 18,
        "name": "Tamim Hasan Likhon",
        "nickname": "Likhon",
        "roll": "74",
        "registrationId": "23201074",
        "email": "23201074@uap-bd.edu",
        "mobile": "01725686229",
        "emergencyContact": "",
        "hometown": "Jamalpur",
        "bloodGroup": "",
        "photo": "Photo/18.png",
        "bio": "CSE Batch 54, Section B • Roll 74"
    },
    {
        "id": 19,
        "name": "S.M. Fahim Mahmud",
        "nickname": "Fahim",
        "roll": "76",
        "registrationId": "23201076",
        "email": "23201072@uap-bd.edu",
        "mobile": "01707598824",
        "emergencyContact": "",
        "hometown": "Sirajganj",
        "bloodGroup": "",
        "photo": "Photo/19.png",
        "bio": "CSE Batch 54, Section B • Roll 76"
    },
    {
        "id": 20,
        "name": "Shakil Ahmed",
        "nickname": "Shakil",
        "roll": "77",
        "registrationId": "23201077",
        "email": "23201077@uap-bd.edu",
        "mobile": "01904774842",
        "emergencyContact": "",
        "hometown": "Tangail",
        "bloodGroup": "",
        "photo": "Photo/20.png",
        "bio": "CSE Batch 54, Section B • Roll 77"
    },
    {
        "id": 21,
        "name": "Naimur Rahman Himel",
        "nickname": "Himel",
        "roll": "79",
        "registrationId": "23201079",
        "email": "23201079@uap-bd.edu",
        "mobile": "01303500089",
        "emergencyContact": "01303500089",
        "hometown": "Sherpur",
        "bloodGroup": "A+",
        "photo": "Photo/21.png",
        "bio": "CSE Batch 54, Section B • Roll 79"
    },
    {
        "id": 22,
        "name": "MD.Mokarram Ahmed",
        "nickname": "Labib",
        "roll": "81",
        "registrationId": "23201081",
        "email": "23201081@uap-bd.edu",
        "mobile": "01643037538",
        "emergencyContact": "",
        "hometown": "Lakshmipur",
        "bloodGroup": "",
        "photo": "Photo/22.png",
        "bio": "CSE Batch 54, Section B • Roll 81"
    },
    {
        "id": 23,
        "name": "Arnob Richard Rozario",
        "nickname": "Arnob",
        "roll": "82",
        "registrationId": "23201082",
        "email": "23201082@uap-bd.edu",
        "mobile": "01627881947",
        "emergencyContact": "",
        "hometown": "Gazipur",
        "bloodGroup": "",
        "photo": "Photo/23.png",
        "bio": "CSE Batch 54, Section B • Roll 82"
    },
    {
        "id": 24,
        "name": "Iffat Mubtahijah Anisha",
        "nickname": "Anisha",
        "roll": "83",
        "registrationId": "23201083",
        "email": "23201083@uap-bd.edu",
        "mobile": "01939872464",
        "emergencyContact": "01820743840",
        "hometown": "Joypurhat",
        "bloodGroup": "B+",
        "photo": "Photo/24.png",
        "bio": "CSE Batch 54, Section B • Roll 83"
    },
    {
        "id": 25,
        "name": "F.M.Maftahul Jannat",
        "nickname": "Jannat",
        "roll": "84",
        "registrationId": "23201084",
        "email": "23201084@uap-bd.edu",
        "mobile": "01312687156",
        "emergencyContact": "01711943553",
        "hometown": "Bogura",
        "bloodGroup": "O+",
        "photo": "Photo/25.png",
        "bio": "CSE Batch 54, Section B • Roll 84"
    },
    {
        "id": 26,
        "name": "Mst. Aysha Siddiquea",
        "nickname": "Aysha",
        "roll": "86",
        "registrationId": "23201086",
        "email": "23201086@uap-bd.edu",
        "mobile": "01775962792",
        "emergencyContact": "01914458025",
        "hometown": "Kushtia",
        "bloodGroup": "B+",
        "photo": "Photo/26.png",
        "bio": "CSE Batch 54, Section B • Roll 86"
    },
    {
        "id": 27,
        "name": "Tasfiah Aiman Khan",
        "nickname": "Tasfiah",
        "roll": "87",
        "registrationId": "23201087",
        "email": "23201087@uap-bd.edu",
        "mobile": "01870280500",
        "emergencyContact": "",
        "hometown": "Gazipur",
        "bloodGroup": "",
        "photo": "Photo/27.png",
        "bio": "CSE Batch 54, Section B • Roll 87"
    },
    {
        "id": 28,
        "name": "Humayra Maya",
        "nickname": "Maya",
        "roll": "89",
        "registrationId": "23201089",
        "email": "23201089@uap-bd.edu",
        "mobile": "01768387278",
        "emergencyContact": "",
        "hometown": "Bogura",
        "bloodGroup": "",
        "photo": "Photo/28.png",
        "bio": "CSE Batch 54, Section B • Roll 89"
    },
    {
        "id": 29,
        "name": "Avishek Hira",
        "nickname": "Hira",
        "roll": "90",
        "registrationId": "23201090",
        "email": "23201090@uap-bd.edu",
        "mobile": "01797170234",
        "emergencyContact": "01712662609",
        "hometown": "Gopalganj",
        "bloodGroup": "A+",
        "photo": "Photo/29.png",
        "bio": "CSE Batch 54, Section B • Roll 90"
    },
    {
        "id": 30,
        "name": "Izzab Mohammad",
        "nickname": "Izzab",
        "roll": "91",
        "registrationId": "23201091",
        "email": "23201091@uap-bd.edu",
        "mobile": "01730402239",
        "emergencyContact": "01571794666",
        "hometown": "Narayanganj",
        "bloodGroup": "A+",
        "photo": "Photo/30.png",
        "bio": "CSE Batch 54, Section B • Roll 91"
    },
    {
        "id": 31,
        "name": "Suria Akter kona",
        "nickname": "Kona",
        "roll": "92",
        "registrationId": "23201092",
        "email": "23201092@uap-bd.edu",
        "mobile": "01328258721",
        "emergencyContact": "",
        "hometown": "Barisal",
        "bloodGroup": "",
        "photo": "Photo/31.png",
        "bio": "CSE Batch 54, Section B • Roll 92"
    },
    {
        "id": 32,
        "name": "Nabila Tabassum",
        "nickname": "Nabila",
        "roll": "93",
        "registrationId": "23201093",
        "email": "23201093@uap-bd.edu",
        "mobile": "01311264093",
        "emergencyContact": "",
        "hometown": "Chandpur",
        "bloodGroup": "O+",
        "photo": "Photo/23201093.jpg",
        "bio": "CSE Batch 54, Section B • Roll 93"
    },
    {
        "id": 33,
        "name": "Humayra Sadia",
        "nickname": "Humayra",
        "roll": "94",
        "registrationId": "23201094",
        "email": "23201094@uap-bd.edu",
        "mobile": "01869409485",
        "emergencyContact": "",
        "hometown": "Rajshahi",
        "bloodGroup": "O+",
        "photo": "Photo/32.png",
        "bio": "CSE Batch 54, Section B • Roll 94"
    },
    {
        "id": 34,
        "name": "Omimma Binte Kamal Onti",
        "nickname": "Onti",
        "roll": "95",
        "registrationId": "23201095",
        "email": "23201095@uap-bd.edu",
        "mobile": "01733699045",
        "emergencyContact": "",
        "hometown": "Patuakhali",
        "bloodGroup": "B+",
        "photo": "Photo/33.png",
        "bio": "CSE Batch 54, Section B • Roll 95"
    },
    {
        "id": 35,
        "name": "Tushar Roy",
        "nickname": "Tushar",
        "roll": "96",
        "registrationId": "23201096",
        "email": "23201096@uap-bd.edu",
        "mobile": "01644503359",
        "emergencyContact": "01724034936",
        "hometown": "Thakurgaon",
        "bloodGroup": "A+",
        "photo": "Photo/34.png",
        "bio": "CSE Batch 54, Section B • Roll 96"
    },
    {
        "id": 36,
        "name": "Intisar Rahman Khan",
        "nickname": "Intisar",
        "roll": "97",
        "registrationId": "23201097",
        "email": "23201097@uap-bd.edu",
        "mobile": "01792616710",
        "emergencyContact": "01711056288",
        "hometown": "Gazipur",
        "bloodGroup": "O+",
        "photo": "Photo/35.png",
        "bio": "CSE Batch 54, Section B • Roll 97"
    },
    {
        "id": 37,
        "name": "Tabassum Siddika Lishamoni",
        "nickname": "Lishamoni",
        "roll": "99",
        "registrationId": "23201099",
        "email": "23201099@uap-bd.edu",
        "mobile": "01790561307",
        "emergencyContact": "01718480261",
        "hometown": "Jamalpur",
        "bloodGroup": "A+",
        "photo": "Photo/36.png",
        "bio": "CSE Batch 54, Section B • Roll 99"
    },
    {
        "id": 38,
        "name": "Samsun Nahar Niha",
        "nickname": "Niha",
        "roll": "100",
        "registrationId": "23201100",
        "email": "23201100@uap-bd.edu",
        "mobile": "01637836962",
        "emergencyContact": "01711288324",
        "hometown": "Bhola",
        "bloodGroup": "B+",
        "photo": "Photo/37.png",
        "bio": "CSE Batch 54, Section B • Roll 100"
    },
    {
        "id": 39,
        "name": "Md.Mahbub - E - Samdani",
        "nickname": "Samdhani",
        "roll": "101",
        "registrationId": "23201101",
        "email": "23201101@uap-bd.edu",
        "mobile": "01794044408",
        "emergencyContact": "01682010867",
        "hometown": "Sirajganj",
        "bloodGroup": "O+",
        "photo": "Photo/38.png",
        "bio": "CSE Batch 54, Section B • Roll 101"
    },
    {
        "id": 40,
        "name": "Md Adil Hossain",
        "nickname": "Adil",
        "roll": "102",
        "registrationId": "23201102",
        "email": "23201102@uap-bd.edu",
        "mobile": "01746856852",
        "emergencyContact": "",
        "hometown": "Netrakona",
        "bloodGroup": "",
        "photo": "Photo/39.png",
        "bio": "CSE Batch 54, Section B • Roll 102"
    },
    {
        "id": 41,
        "name": "Rifa Tusfia Mouri",
        "nickname": "Mouri",
        "roll": "103",
        "registrationId": "23201103",
        "email": "23201103@uap-bd.edu",
        "mobile": "01728491947",
        "emergencyContact": "",
        "hometown": "Jamalpur",
        "bloodGroup": "",
        "photo": "Photo/40.png",
        "bio": "CSE Batch 54, Section B • Roll 103"
    },
    {
        "id": 42,
        "name": "Snigdha Mondal",
        "nickname": "Snigdha",
        "roll": "104",
        "registrationId": "23201104",
        "email": "23201104@uap-bd.edu",
        "mobile": "01725584441",
        "emergencyContact": "",
        "hometown": "Dhaka",
        "bloodGroup": "",
        "photo": "Photo/41.png",
        "bio": "CSE Batch 54, Section B • Roll 104"
    },
    {
        "id": 43,
        "name": "Sultana Rupa (Miraa)",
        "nickname": "Mira",
        "roll": "106",
        "registrationId": "23201106",
        "email": "23201106@uap-bd.edu",
        "mobile": "01604178188",
        "emergencyContact": "",
        "hometown": "Faridpur",
        "bloodGroup": "B+",
        "photo": "Photo/42.png",
        "bio": "CSE Batch 54, Section B • Roll 106"
    },
    {
        "id": 44,
        "name": "Md.Rohan Hasan Khan",
        "nickname": "Rohan",
        "roll": "108",
        "registrationId": "23201108",
        "email": "23201108@uap-bd.edu",
        "mobile": "01999240988",
        "emergencyContact": "01516566397",
        "hometown": "Jashore",
        "bloodGroup": "B-",
        "photo": "Photo/43.png",
        "bio": "CSE Batch 54, Section B • Roll 108"
    },
    {
        "id": 45,
        "name": "Mijanur Rahman",
        "nickname": "Sowrov",
        "roll": "110",
        "registrationId": "23201110",
        "email": "23201110@uap-bd.edu",
        "mobile": "01635070125",
        "emergencyContact": "01726565685",
        "hometown": "Noakhali",
        "bloodGroup": "O+",
        "photo": "Photo/44.png",
        "bio": "Website Developer • CSE Batch 54, Section B • Roll 110"
    }
];

let allStudents = [...fallbackStudents];
let currentSlideIndex = 0;
let slideIntervalId = null;
let isSliderPaused = false;
let currentOpenedStudent = null;

// DOM Elements
const galleryEl = document.getElementById("studentsGallery");
const searchInput = document.getElementById("searchInput");
const bloodFilter = document.getElementById("bloodGroupFilter");
const hometownFilter = document.getElementById("hometownFilter");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const resultsCountEl = document.getElementById("resultsCount");
const noResultsMsg = document.getElementById("noResultsMsg");

const sliderImg = document.getElementById("sliderImage");
const sliderCounter = document.getElementById("counter");
const sliderContainer = document.getElementById("sliderContainer");
const sliderPrevBtn = document.getElementById("sliderPrev");
const sliderNextBtn = document.getElementById("sliderNext");

// ================= 1. DATA STORE & INITIALIZATION =================
// Storage abstraction: uses localStorage now; switch mode/methods to fetch('/api/...') when connecting a server.
const DataStore = {
    mode: "local",
    KEYS: {
        STUDENTS: "uap_students_override",
        FACULTY: "uap_faculty_override",
        CRS: "uap_crs_override",
        DRIVES: "uap_drives_override",
        NOTICES: "uap_notices_override",
        NOTICE_SETTINGS: "uap_notice_settings",
        MEMORIES: "uap_memories",
        ADMIN_SESSION: "uap_admin_session",
        ADMIN_CREDS: "uap_admin_creds"
    },
    async loadStudents() {
        let baseList = allStudents;
        try {
            const response = await fetch("students.json", { cache: "no-store" });
            if (response.ok) {
                const json = await response.json();
                if (Array.isArray(json)) baseList = json;
            }
        } catch (e) {
            console.info("Using embedded student fallback data.");
        }

        try {
            const override = localStorage.getItem(this.KEYS.STUDENTS);
            if (override) {
                const parsed = JSON.parse(override);
                if (Array.isArray(parsed)) {
                    const baseByReg = new Map(baseList.map(s => [String(s.registrationId || s.id), s]));
                    let synced = false;
                    const merged = parsed.map(s => {
                        const base = baseByReg.get(String(s.registrationId || s.id));
                        const hasDefaultPhoto = !s.photo || s.photo.includes("default-student.svg");
                        if (hasDefaultPhoto && base && base.photo && !base.photo.includes("default-student.svg")) {
                            synced = true;
                            return { ...s, photo: base.photo };
                        }
                        return s;
                    });
                    if (synced) this.saveStudents(merged);
                    return merged;
                }
            }
        } catch (e) {
            console.warn("Invalid local student override, falling back to students.json");
        }
        return baseList;
    },
    saveStudents(list) {
        try {
            localStorage.setItem(this.KEYS.STUDENTS, JSON.stringify(list));
            return true;
        } catch (e) {
            console.warn("Could not save students to localStorage:", e);
            return false;
        }
    },
    async loadFaculty() {
        try {
            const override = localStorage.getItem(this.KEYS.FACULTY);
            if (override) {
                const parsed = JSON.parse(override);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {
            console.warn("Invalid local faculty override, falling back to faculty.json");
        }
        try {
            const response = await fetch("faculty.json");
            if (response.ok) return await response.json();
        } catch (e) {
            console.warn("Could not load faculty.json:", e);
        }
        return [];
    },
    saveFaculty(list) {
        try {
            localStorage.setItem(this.KEYS.FACULTY, JSON.stringify(list));
            return true;
        } catch (e) {
            console.warn("Could not save faculty to localStorage:", e);
            return false;
        }
    },
    loadCRs(defaultList) {
        try {
            const override = localStorage.getItem(this.KEYS.CRS);
            if (override) {
                const parsed = JSON.parse(override);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {
            console.warn("Invalid local CR override, using defaults");
        }
        return defaultList;
    },
    saveCRs(list) {
        try {
            localStorage.setItem(this.KEYS.CRS, JSON.stringify(list));
            return true;
        } catch (e) {
            console.warn("Could not save CRs to localStorage:", e);
            return false;
        }
    },
    loadDrives() {
        try {
            const stored = localStorage.getItem(this.KEYS.DRIVES);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {
            console.warn("Invalid local drive links");
        }
        return [];
    },
    saveDrives(list) {
        try {
            localStorage.setItem(this.KEYS.DRIVES, JSON.stringify(list));
            return true;
        } catch (e) {
            console.warn("Could not save drive links:", e);
            return false;
        }
    },
    loadNotices() {
        try {
            const stored = localStorage.getItem(this.KEYS.NOTICES);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {
            console.warn("Invalid local notices data");
        }
        return [];
    },
    saveNotices(list) {
        try {
            localStorage.setItem(this.KEYS.NOTICES, JSON.stringify(list));
            return true;
        } catch (e) {
            console.warn("Could not save notices:", e);
            return false;
        }
    },
    loadNoticeSettings(defaults) {
        try {
            const stored = localStorage.getItem(this.KEYS.NOTICE_SETTINGS);
            if (stored) {
                const parsed = JSON.parse(stored);
                if (parsed && typeof parsed === "object") {
                    return { ...defaults, ...parsed };
                }
            }
        } catch (e) {
            console.warn("Invalid local notice settings");
        }
        return { ...defaults };
    },
    saveNoticeSettings(cfg) {
        try {
            localStorage.setItem(this.KEYS.NOTICE_SETTINGS, JSON.stringify(cfg));
            return true;
        } catch (e) {
            console.warn("Could not save notice settings:", e);
            return false;
        }
    }
};

async function initApp() {
    allStudents = await DataStore.loadStudents();

    populateHometownOptions();
    renderGallery(allStudents);
    renderAnalytics();
    initSlider();
    initMemories();
    initCRs();
    initDrives();
    initNotices();
    await initFaculty();
    setupEventListeners();
    updateAdminUI();
}

// Populate Hometown Filter dropdown with unique hometowns
function populateHometownOptions() {
    if (!hometownFilter) return;
    const prevValue = hometownFilter.value || "all";
    hometownFilter.innerHTML = '<option value="all">All Hometowns</option>';

    const hometowns = new Set();
    allStudents.forEach(s => {
        if (s.hometown && s.hometown.trim()) {
            hometowns.add(s.hometown.trim());
        }
    });

    const sortedHometowns = Array.from(hometowns).sort();
    sortedHometowns.forEach(h => {
        const opt = document.createElement("option");
        opt.value = h;
        opt.textContent = h;
        hometownFilter.appendChild(opt);
    });

    if (prevValue !== "all" && hometowns.has(prevValue)) {
        hometownFilter.value = prevValue;
    }
}

// ================= 3. GALLERY RENDERING =================
function renderGallery(students) {
    if (!galleryEl) return;
    galleryEl.innerHTML = "";

    if (students.length === 0) {
        galleryEl.style.display = "none";
        if (noResultsMsg) noResultsMsg.style.display = "block";
        if (resultsCountEl) resultsCountEl.textContent = `Showing 0 of ${allStudents.length} students`;
        return;
    }

    galleryEl.style.display = "grid";
    if (noResultsMsg) noResultsMsg.style.display = "none";
    if (resultsCountEl) resultsCountEl.textContent = `Showing ${students.length} of ${allStudents.length} students`;

    students.forEach(student => {
        const card = document.createElement("div");
        card.className = "card";
        card.onclick = () => openStudentModal(student);

        const hasPhone = student.mobile && student.mobile.trim() !== "";
        const hasEmail = student.email && student.email.trim() !== "";
        const cleanMobile = hasPhone ? student.mobile.replace(/[^0-9+]/g, '') : '';
        const waNumber = hasPhone ? (cleanMobile.startsWith('+') ? cleanMobile : '88' + cleanMobile.replace(/^0+/, '')) : '';
        const gmailUrl = hasEmail ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(student.email)}` : '';

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${student.photo}" alt="${student.name}" loading="lazy" onerror="this.src='Photo/default-student.svg'">
                ${student.bloodGroup ? `<span class="blood-badge" title="Blood Group: ${student.bloodGroup}">🩸 ${student.bloodGroup}</span>` : ''}
            </div>
            <div class="card-body">
                <h3>${student.name}</h3>
                <div class="card-meta">
                    <strong>Reg ID:</strong> <span class="reg-badge">${student.registrationId || '--'}</span>
                    <strong style="margin-left:8px;">Roll:</strong> <span>${student.roll || '--'}</span>
                </div>
                <div class="card-meta">
                    <strong>District:</strong> <span>${student.hometown || 'Not provided'}</span>
                </div>
                <div class="card-meta">
                    <strong>Mobile:</strong> <span>${student.mobile || 'Not provided'}</span>
                </div>
                <div class="card-footer" onclick="event.stopPropagation()">
                    ${hasPhone ? `
                        <a href="tel:${cleanMobile}" class="card-btn call" title="Call ${student.name}">
                            📞 Call
                        </a>
                        <a href="https://wa.me/${waNumber}" target="_blank" class="card-btn whatsapp" title="WhatsApp Message">
                            💬 WhatsApp
                        </a>
                    ` : ''}
                    ${hasEmail ? `
                        <a href="${gmailUrl}" target="_blank" class="card-btn email" title="Send email via Gmail to ${student.name}">
                            ✉️ Mail
                        </a>
                    ` : `
                        <button class="card-btn" onclick="openStudentModalById(${student.id})">
                            👁️ Details
                        </button>
                    `}
                </div>
                <div class="admin-card-actions admin-only" onclick="event.stopPropagation()">
                    <button type="button" class="btn-admin-mini edit" onclick="openStudentFormModal('${student.id}')" title="Edit Student">✏️ Edit</button>
                    <button type="button" class="btn-admin-mini del" onclick="deleteStudent('${student.id}')" title="Delete Student">🗑️ Delete</button>
                </div>
            </div>
        `;
        galleryEl.appendChild(card);
    });
}

function openStudentModalById(id) {
    const student = allStudents.find(s => String(s.id) === String(id));
    if (student) openStudentModal(student);
}

// ================= 4. SEARCH & FILTER LOGIC =================
function applyFilters() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedBlood = bloodFilter ? bloodFilter.value : "all";
    const selectedHometown = hometownFilter ? hometownFilter.value : "all";

    if (clearSearchBtn) {
        clearSearchBtn.style.display = query.length > 0 ? "block" : "none";
    }

    const filtered = allStudents.filter(student => {
        const nameMatch = student.name && student.name.toLowerCase().includes(query);
        const nicknameMatch = student.nickname && student.nickname.toLowerCase().includes(query);
        const regMatch = student.registrationId && student.registrationId.toLowerCase().includes(query);
        const rollMatch = student.roll && student.roll.toLowerCase() === query;
        const hometownMatch = student.hometown && student.hometown.toLowerCase().includes(query);
        const mobileMatch = student.mobile && student.mobile.toLowerCase().includes(query);
        const emailMatch = student.email && student.email.toLowerCase().includes(query);
        const bloodMatchQuery = student.bloodGroup && student.bloodGroup.toLowerCase().includes(query);

        const matchesQuery = query === "" || nameMatch || nicknameMatch || regMatch || rollMatch || hometownMatch || mobileMatch || emailMatch || bloodMatchQuery;

        const matchesBlood = selectedBlood === "all" || (student.bloodGroup && student.bloodGroup.toUpperCase() === selectedBlood.toUpperCase());
        const matchesHometown = selectedHometown === "all" || (student.hometown && student.hometown.toLowerCase() === selectedHometown.toLowerCase());

        return matchesQuery && matchesBlood && matchesHometown;
    });

    renderGallery(filtered);
}

function resetAllFilters() {
    if (searchInput) searchInput.value = "";
    if (bloodFilter) bloodFilter.value = "all";
    if (hometownFilter) hometownFilter.value = "all";
    if (clearSearchBtn) clearSearchBtn.style.display = "none";
    renderGallery(allStudents);
}

// ================= 5. SLIDER FUNCTIONALITY =================
function getSliderStudents() {
    const valid = allStudents.filter(s => s.photo && !s.photo.endsWith(".svg"));
    return valid.length > 0 ? valid : allStudents;
}

function initSlider() {
    updateSliderUI();
    startSliderTimer();

    if (sliderPrevBtn) {
        sliderPrevBtn.onclick = (e) => {
            e.stopPropagation();
            prevSlide();
        };
    }

    if (sliderNextBtn) {
        sliderNextBtn.onclick = (e) => {
            e.stopPropagation();
            nextSlide();
        };
    }

    if (sliderContainer) {
        sliderContainer.addEventListener("mouseenter", () => {
            isSliderPaused = true;
            stopSliderTimer();
        });

        sliderContainer.addEventListener("mouseleave", () => {
            isSliderPaused = false;
            startSliderTimer();
        });
    }
}

function updateSliderUI() {
    const sliderList = getSliderStudents();
    if (!sliderImg || sliderList.length === 0) return;
    sliderImg.src = sliderList[currentSlideIndex].photo;
    sliderImg.alt = sliderList[currentSlideIndex].name;
    if (sliderCounter) {
        sliderCounter.textContent = `${currentSlideIndex + 1} / ${sliderList.length}`;
    }
}

function nextSlide() {
    const sliderList = getSliderStudents();
    if (!sliderImg || sliderList.length === 0) return;
    sliderImg.classList.add("slide-out");

    setTimeout(() => {
        currentSlideIndex = (currentSlideIndex + 1) % sliderList.length;
        updateSliderUI();
        sliderImg.classList.remove("slide-out");
        sliderImg.classList.add("slide-in");

        setTimeout(() => {
            sliderImg.classList.remove("slide-in");
        }, 500);
    }, 450);
}

function prevSlide() {
    const sliderList = getSliderStudents();
    if (!sliderImg || sliderList.length === 0) return;
    sliderImg.classList.add("slide-out");

    setTimeout(() => {
        currentSlideIndex = (currentSlideIndex - 1 + sliderList.length) % sliderList.length;
        updateSliderUI();
        sliderImg.classList.remove("slide-out");
        sliderImg.classList.add("slide-in");

        setTimeout(() => {
            sliderImg.classList.remove("slide-in");
        }, 500);
    }, 450);
}

function startSliderTimer() {
    stopSliderTimer();
    slideIntervalId = setInterval(() => {
        if (!isSliderPaused) {
            nextSlide();
        }
    }, 3200);
}

function stopSliderTimer() {
    if (slideIntervalId) {
        clearInterval(slideIntervalId);
        slideIntervalId = null;
    }
}

// ================= 6. MODAL & DIGITAL STUDENT ID =================
function openStudentModal(student) {
    currentOpenedStudent = student;
    toggleStudentIdCard(false);

    const modal = document.getElementById("imageModal");
    if (!modal) return;

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";

    const modalImg = document.getElementById("modalImg");
    if (modalImg) {
        modalImg.src = student.photo;
        modalImg.alt = student.name;
    }

    const titleEl = document.getElementById("modalTitle");
    if (titleEl) titleEl.textContent = student.name;

    const bloodTag = document.getElementById("modalBloodTag");
    if (bloodTag) {
        if (student.bloodGroup) {
            bloodTag.textContent = `🩸 Blood: ${student.bloodGroup}`;
            bloodTag.style.display = "inline-block";
        } else {
            bloodTag.style.display = "none";
        }
    }

    const nameEl = document.querySelector("#modalName span");
    if (nameEl) nameEl.textContent = student.name || "Not provided";

    const regEl = document.getElementById("modalRegText");
    if (regEl) regEl.textContent = student.registrationId || "--";

    const rollEl = document.getElementById("modalRollText");
    if (rollEl) rollEl.textContent = student.roll || "--";

    const emailTextEl = document.getElementById("modalEmailText");
    const gmailUrl = student.email ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(student.email)}` : '';

    if (emailTextEl) {
        emailTextEl.innerHTML = student.email ? 
            `<a href="${gmailUrl}" target="_blank" style="color:#38bdf8; text-decoration:none; font-weight:600;" title="Click to compose in Gmail">${student.email}</a>` : 
            "Not provided";
    }

    const hometownEl = document.querySelector("#modalHometown span");
    if (hometownEl) hometownEl.textContent = student.hometown || "Not provided";

    const mobileEl = document.querySelector("#modalMobile span");
    if (mobileEl) {
        mobileEl.innerHTML = student.mobile ? 
            `<a href="tel:${student.mobile}" style="color:#38bdf8; text-decoration:none;">${student.mobile}</a>` : 
            "Not provided";
    }

    const emergencyEl = document.getElementById("modalEmergencyText");
    if (emergencyEl) {
        emergencyEl.innerHTML = student.emergencyContact ?
            `<a href="tel:${student.emergencyContact}" style="color:#f87171; text-decoration:none;">${student.emergencyContact}</a>` :
            "Not provided";
    }

    const bioEl = document.querySelector("#modalBio span");
    if (bioEl) bioEl.textContent = student.bio || "CSE Batch 54, Section B";

    // Setup Digital ID View
    const idPhoto = document.getElementById("idCardPhoto");
    if (idPhoto) idPhoto.src = student.photo;

    const idName = document.getElementById("idCardName");
    if (idName) idName.textContent = student.name;

    const idReg = document.getElementById("idCardReg");
    if (idReg) idReg.textContent = student.registrationId || "--";

    const idRoll = document.getElementById("idCardRoll");
    if (idRoll) idRoll.textContent = student.roll || "--";

    const idDist = document.getElementById("idCardDist");
    if (idDist) idDist.textContent = student.hometown || "Bangladesh";

    const idBlood = document.getElementById("idCardBlood");
    if (idBlood) {
        idBlood.textContent = student.bloodGroup || "--";
        idBlood.style.display = student.bloodGroup ? "block" : "none";
    }

    // Email Buttons
    const gmailBtn = document.getElementById("modalGmailBtn");
    const copyEmailBtn = document.getElementById("modalCopyEmailBtn");

    if (student.email && student.email.trim() !== "") {
        if (gmailBtn) {
            gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(student.email)}`;
            gmailBtn.style.display = "inline-flex";
        }
        if (copyEmailBtn) copyEmailBtn.style.display = "inline-flex";
    } else {
        if (gmailBtn) gmailBtn.style.display = "none";
        if (copyEmailBtn) copyEmailBtn.style.display = "none";
    }

    // Phone / WhatsApp Buttons
    const callBtn = document.getElementById("modalCallBtn");
    const waBtn = document.getElementById("modalWaBtn");

    if (student.mobile && student.mobile.trim() !== "") {
        const cleanMobile = student.mobile.replace(/[^0-9+]/g, '');
        const waNumber = cleanMobile.startsWith('+') ? cleanMobile : '88' + cleanMobile.replace(/^0+/, '');

        if (callBtn) {
            callBtn.href = `tel:${cleanMobile}`;
            callBtn.style.display = "inline-flex";
        }
        if (waBtn) {
            waBtn.href = `https://wa.me/${waNumber}`;
            waBtn.style.display = "inline-flex";
        }
    } else {
        if (callBtn) callBtn.style.display = "none";
        if (waBtn) waBtn.style.display = "none";
    }
}

function toggleStudentIdCard(showId) {
    const normalView = document.getElementById("modalNormalView");
    const idView = document.getElementById("modalIdCardView");

    if (showId) {
        if (normalView) normalView.style.display = "none";
        if (idView) idView.style.display = "block";
    } else {
        if (normalView) normalView.style.display = "flex";
        if (idView) idView.style.display = "none";
    }
}

function copyCurrentStudentEmail() {
    if (!currentOpenedStudent || !currentOpenedStudent.email) return;
    copyTextToClipboard(currentOpenedStudent.email, `Copied ${currentOpenedStudent.name}'s email!`);
}

function closeModal() {
    const modal = document.getElementById("imageModal");
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "";
}

// ================= 7. VCARD GENERATOR (.VCF) =================
function generateVCardString(student) {
    const nameParts = student.name.trim().split(" ");
    const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";
    const firstName = nameParts.length > 1 ? nameParts.slice(0, -1).join(" ") : student.name;

    return [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${student.name}`,
        `N:${lastName};${firstName};;;`,
        "ORG:University of Asia Pacific;Department of Computer Science & Engineering",
        "TITLE:Student (CSE Batch 54, Section B)",
        student.mobile ? `TEL;TYPE=CELL:${student.mobile}` : "",
        student.emergencyContact ? `TEL;TYPE=HOME:${student.emergencyContact}` : "",
        student.email ? `EMAIL;TYPE=INTERNET:${student.email}` : "",
        student.hometown ? `ADR;TYPE=HOME:;;;${student.hometown};;;Bangladesh` : "",
        `NOTE:Registration ID: ${student.registrationId || '--'} | Roll: ${student.roll || '--'} | Blood: ${student.bloodGroup || '--'}`,
        "END:VCARD"
    ].filter(Boolean).join("\r\n");
}

function downloadCurrentStudentVCard() {
    if (!currentOpenedStudent) return;
    const vcard = generateVCardString(currentOpenedStudent);
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const filename = `${currentOpenedStudent.name.replace(/\s+/g, '_')}_UAP.vcf`;
    triggerFileDownload(blob, filename);
    showToast(`💾 Saved ${currentOpenedStudent.name}'s contact file!`);
}

function downloadAllVCards() {
    const allCards = allStudents.map(generateVCardString).join("\r\n\r\n");
    const blob = new Blob([allCards], { type: "text/vcard;charset=utf-8" });
    const filename = "UAP_CSE_Batch_54_Section_B_All_45_Contacts.vcf";
    triggerFileDownload(blob, filename);
    showToast("💾 Saved all 45 classmate contacts to file!");
}

function triggerFileDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ================= 8. CLASS DEMOGRAPHICS & ANALYTICS =================
function renderAnalytics() {
    // 1. KPI Counts
    const totalEl = document.getElementById("statTotalStudents");
    if (totalEl) totalEl.textContent = allStudents.length;

    const bloodCount = allStudents.filter(s => s.bloodGroup && s.bloodGroup.trim() !== "").length;
    const bloodDonorEl = document.getElementById("statBloodDonors");
    if (bloodDonorEl) bloodDonorEl.textContent = bloodCount;

    const districtSet = new Set(allStudents.map(s => s.hometown && s.hometown.trim()).filter(Boolean));
    const distEl = document.getElementById("statDistricts");
    if (distEl) distEl.textContent = districtSet.size;

    // 2. Blood Groups Distribution
    const bloodFreq = {};
    allStudents.forEach(s => {
        const b = s.bloodGroup ? s.bloodGroup.toUpperCase() : "Unknown";
        bloodFreq[b] = (bloodFreq[b] || 0) + 1;
    });

    const bloodContainer = document.getElementById("bloodBarsContainer");
    if (bloodContainer) {
        bloodContainer.innerHTML = "";
        const bloodColors = {
            "O+": "#ef4444",
            "A+": "#38bdf8",
            "B+": "#22c55e",
            "AB+": "#a855f7",
            "B-": "#f59e0b",
            "A-": "#ec4899",
            "O-": "#f97316",
            "AB-": "#06b6d4",
            "Unknown": "#64748b"
        };

        Object.keys(bloodFreq).sort((a,b) => bloodFreq[b] - bloodFreq[a]).forEach(b => {
            const count = bloodFreq[b];
            const percent = Math.round((count / allStudents.length) * 100);
            const color = bloodColors[b] || "#3b82f6";

            const barItem = document.createElement("div");
            barItem.className = "bar-item";
            barItem.title = `Click to filter students with ${b} blood group`;
            barItem.onclick = () => filterByAnalyticsBlood(b);

            barItem.innerHTML = `
                <div class="bar-info">
                    <span>🩸 ${b}</span>
                    <span>${count} students (${percent}%)</span>
                </div>
                <div class="bar-track">
                    <div class="bar-fill" style="width: ${percent}%; background: ${color};"></div>
                </div>
            `;
            bloodContainer.appendChild(barItem);
        });
    }

    // 3. District / Hometown Representation
    const distFreq = {};
    allStudents.forEach(s => {
        if (s.hometown && s.hometown.trim()) {
            const d = s.hometown.trim();
            distFreq[d] = (distFreq[d] || 0) + 1;
        }
    });

    const distContainer = document.getElementById("districtListContainer");
    if (distContainer) {
        distContainer.innerHTML = "";
        Object.keys(distFreq).sort((a,b) => distFreq[b] - distFreq[a]).forEach(d => {
            const pill = document.createElement("div");
            pill.className = "district-pill";
            pill.title = `Click to filter students from ${d}`;
            pill.onclick = () => filterByAnalyticsDistrict(d);
            pill.innerHTML = `📍 ${d} <strong>${distFreq[d]}</strong>`;
            distContainer.appendChild(pill);
        });
    }
}

function filterByAnalyticsBlood(bloodGroup) {
    switchTab("students");
    if (bloodFilter) {
        bloodFilter.value = bloodGroup === "Unknown" ? "all" : bloodGroup;
    }
    applyFilters();
}

function filterByAnalyticsDistrict(district) {
    const modal = document.getElementById("districtStudentsModal");
    const titleEl = document.getElementById("districtModalTitle");
    const subtitleEl = document.getElementById("districtModalSubtitle");
    const listEl = document.getElementById("districtModalList");
    if (!modal || !listEl) return;

    const matching = allStudents.filter(
        s => s.hometown && s.hometown.trim().toLowerCase() === district.toLowerCase()
    );

    if (titleEl) titleEl.textContent = `Students from ${district}`;
    if (subtitleEl) {
        subtitleEl.textContent = `${matching.length} ${matching.length === 1 ? "classmate" : "classmates"} in CSE Batch 54, Section B`;
    }

    listEl.innerHTML = "";
    matching.forEach(student => {
        const item = document.createElement("div");
        item.className = "district-student-item";
        item.title = `View full profile of ${student.name}`;
        item.onclick = () => {
            closeDistrictStudentsModal();
            openStudentModal(student);
        };

        item.innerHTML = `
            <img src="${student.photo}" alt="${student.name}" class="district-student-avatar" onerror="this.src='Photo/default-student.svg'">
            <div class="district-student-info">
                <h4>${student.name}</h4>
                <div class="district-student-meta">
                    <span>Roll: ${student.roll || "--"}</span>
                    <span>ID: ${student.registrationId || "--"}</span>
                    ${student.bloodGroup ? `<span class="district-student-blood">🩸 ${student.bloodGroup}</span>` : ""}
                </div>
            </div>
        `;
        listEl.appendChild(item);
    });

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeDistrictStudentsModal() {
    const modal = document.getElementById("districtStudentsModal");
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "";
}

// ================= 9. BROADCAST MAILER (EMAIL ALL) =================
function emailAllClassmates() {
    const emails = allStudents
        .map(s => s.email && s.email.trim())
        .filter(Boolean);

    if (emails.length === 0) {
        showToast("⚠️ No student emails found.");
        return;
    }

    const bccList = emails.join(",");
    const subject = encodeURIComponent("UAP CSE Batch 54 (Section B) - Class Announcement / Notice");

    const gmailBtn = document.getElementById("gmailAllBtn");
    if (gmailBtn) {
        gmailBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&bcc=${encodeURIComponent(bccList)}&su=${subject}`;
    }

    const defaultMailBtn = document.getElementById("defaultMailAllBtn");
    if (defaultMailBtn) {
        defaultMailBtn.href = `mailto:?bcc=${bccList}&subject=${subject}`;
    }

    const textarea = document.getElementById("allEmailsTextarea");
    if (textarea) {
        textarea.value = emails.join(", ");
    }

    const emailModal = document.getElementById("emailAllModal");
    if (emailModal) {
        emailModal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }
}

function closeEmailAllModal() {
    const emailModal = document.getElementById("emailAllModal");
    if (emailModal) emailModal.style.display = "none";
    document.body.style.overflow = "";
}

function copyAllEmails() {
    const emails = allStudents
        .map(s => s.email && s.email.trim())
        .filter(Boolean);

    if (emails.length === 0) return;

    const emailText = emails.join(", ");
    copyTextToClipboard(emailText, `Copied all ${emails.length} student emails to clipboard!`);
}

function copyTextToClipboard(text, successMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`✅ ${successMessage}`);
        }).catch(() => fallbackCopy(text, successMessage));
    } else {
        fallbackCopy(text, successMessage);
    }
}

function fallbackCopy(text, successMessage) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    showToast(`✅ ${successMessage}`);
}

function showToast(message) {
    let toast = document.getElementById("toastNotification");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toastNotification";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3200);
}

// ================= 11. TAB NAVIGATION & SCROLL =================
function switchTab(tabName) {
    document.querySelectorAll(".tab-content").forEach(el => {
        el.style.display = "none";
        el.classList.remove("active");
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    const targetSection = document.getElementById(`${tabName}Section`);
    if (targetSection) {
        targetSection.style.display = "block";
        targetSection.classList.add("active");
    }

    const targetBtn = document.getElementById(`tab${tabName.charAt(0).toUpperCase() + tabName.slice(1)}Btn`);
    if (targetBtn) {
        targetBtn.classList.add("active");
    }

    window.scrollTo({ top: tabName === "students" ? 120 : 0, behavior: "smooth" });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Memory / Event photo modal viewer
function openMemoryModal(photoUrl, title) {
    const modal = document.getElementById("imageModal");
    if (!modal) return;

    toggleStudentIdCard(false);
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";

    const modalImg = document.getElementById("modalImg");
    if (modalImg) {
        modalImg.src = photoUrl;
        modalImg.alt = title;
    }

    const titleEl = document.getElementById("modalTitle");
    if (titleEl) titleEl.textContent = title;

    const bloodTag = document.getElementById("modalBloodTag");
    if (bloodTag) bloodTag.style.display = "none";

    const nameEl = document.querySelector("#modalName span");
    if (nameEl) nameEl.textContent = title;

    const emailTextEl = document.getElementById("modalEmailText");
    if (emailTextEl) emailTextEl.textContent = "uap-cse-54b@uap-bd.edu";

    const hometownEl = document.querySelector("#modalHometown span");
    if (hometownEl) hometownEl.textContent = "University of Asia Pacific";

    const mobileEl = document.querySelector("#modalMobile span");
    if (mobileEl) mobileEl.textContent = "CSE Batch 54, Section B Memories";

    const bioEl = document.querySelector("#modalBio span");
    if (bioEl) bioEl.textContent = "Cherished campus moments captured with classmates.";

    const gmailBtn = document.getElementById("modalGmailBtn");
    const copyEmailBtn = document.getElementById("modalCopyEmailBtn");
    const callBtn = document.getElementById("modalCallBtn");
    const waBtn = document.getElementById("modalWaBtn");
    const vcfBtn = document.getElementById("modalVcfBtn");
    if (gmailBtn) gmailBtn.style.display = "none";
    if (copyEmailBtn) copyEmailBtn.style.display = "none";
    if (callBtn) callBtn.style.display = "none";
    if (waBtn) waBtn.style.display = "none";
    if (vcfBtn) vcfBtn.style.display = "none";
}

// ================= 12. EVENT LISTENERS =================
function setupEventListeners() {
    if (searchInput) {
        searchInput.addEventListener("input", applyFilters);
    }

    if (bloodFilter) {
        bloodFilter.addEventListener("change", applyFilters);
    }

    if (hometownFilter) {
        hometownFilter.addEventListener("change", applyFilters);
    }

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener("click", resetAllFilters);
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            applyFilters();
        });
    }

    // Back to top scroll listener
    const bttBtn = document.getElementById("backToTopBtn");
    window.addEventListener("scroll", () => {
        if (bttBtn) {
            if (window.scrollY > 350) {
                bttBtn.classList.add("show");
            } else {
                bttBtn.classList.remove("show");
            }
        }
    });

    // Modal click outside to close
    window.addEventListener("click", (e) => {
        const modal = document.getElementById("imageModal");
        if (e.target === modal) closeModal();
        const emailAllModal = document.getElementById("emailAllModal");
        if (e.target === emailAllModal) closeEmailAllModal();
        const districtModal = document.getElementById("districtStudentsModal");
        if (e.target === districtModal) closeDistrictStudentsModal();
        const memFormModal = document.getElementById("memoryFormModal");
        if (e.target === memFormModal) closeMemoryFormModal();
        const memViewModal = document.getElementById("memoryViewerModal");
        if (e.target === memViewModal) closeMemoryViewerModal();
        const coverModal = document.getElementById("coverPageModal");
        if (e.target === coverModal) closeCoverPageModal();
        const adminLoginModal = document.getElementById("adminLoginModal");
        if (e.target === adminLoginModal) closeAdminLoginModal();
        const adminPanelModal = document.getElementById("adminPanelModal");
        if (e.target === adminPanelModal) closeAdminPanelModal();
        const studentFormModal = document.getElementById("studentFormModal");
        if (e.target === studentFormModal) closeStudentFormModal();
        const facultyFormModal = document.getElementById("facultyFormModal");
        if (e.target === facultyFormModal) closeFacultyFormModal();
        const crFormModal = document.getElementById("crFormModal");
        if (e.target === crFormModal) closeCrFormModal();
        const driveFormModal = document.getElementById("driveFormModal");
        if (e.target === driveFormModal) closeDriveFormModal();
        const noticeFormModal = document.getElementById("noticeFormModal");
        if (e.target === noticeFormModal) closeNoticeFormModal();
        const noticeBoardConfigModal = document.getElementById("noticeBoardConfigModal");
        if (e.target === noticeBoardConfigModal) closeNoticeBoardConfigModal();
        const noticeCategoryModal = document.getElementById("noticeCategoryModal");
        if (e.target === noticeCategoryModal) closeNoticeCategoryModal();
        const deleteConfirmModal = document.getElementById("deleteConfirmModal");
        if (e.target === deleteConfirmModal) closeDeleteConfirmModal();
    });

    // Keyboard shortcuts: ESC to close modals, Left/Right arrows in fullscreen lightbox
    window.addEventListener("keydown", (e) => {
        const fsModal = document.getElementById("memoryFullscreenModal");
        if (fsModal && fsModal.style.display === "flex") {
            if (e.key === "Escape") {
                closeMemoryFullscreenModal();
                return;
            }
            if (e.key === "ArrowLeft") {
                navigateMemoryFullscreen(-1);
                return;
            }
            if (e.key === "ArrowRight") {
                navigateMemoryFullscreen(1);
                return;
            }
        }
        if (e.key === "Escape") {
            const deleteConfirmModal = document.getElementById("deleteConfirmModal");
            if (deleteConfirmModal && deleteConfirmModal.style.display === "flex") {
                closeDeleteConfirmModal();
                return;
            }
            closeModal();
            closeEmailAllModal();
            closeDistrictStudentsModal();
            closeMemoryFormModal();
            closeMemoryViewerModal();
            closeCoverPageModal();
            closeAdminLoginModal();
            closeAdminPanelModal();
            closeStudentFormModal();
            closeFacultyFormModal();
            closeCrFormModal();
            closeDriveFormModal();
            closeNoticeFormModal();
            closeNoticeBoardConfigModal();
            closeNoticeCategoryModal();
        }
    });
}




// ================= 13. CAMPUS MEMORIES (ADD, EDIT, DELETE, VIEW) =================
const LEGACY_DEFAULT_MEMORY_IDS = new Set(["mem-1", "mem-2", "mem-3", "mem-4"]);

const MAX_MEMORIES_BATCH = 50;

let allMemories = [];
let currentMemoryPhotoData = "";
let queuedMemoryItems = [];

// IndexedDB storage for Campus Memories so 50+ photos save reliably beyond localStorage 5MB limits
const MemoryDB = {
    DB_NAME: "uap_memories_db",
    STORE_NAME: "memories",
    KEY: "items",
    open() {
        return new Promise((resolve, reject) => {
            if (!window.indexedDB) return reject(new Error("IndexedDB unavailable"));
            const req = indexedDB.open(this.DB_NAME, 1);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains(this.STORE_NAME)) {
                    db.createObjectStore(this.STORE_NAME);
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    },
    async load() {
        const db = await this.open();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.STORE_NAME, "readonly");
            const req = tx.objectStore(this.STORE_NAME).get(this.KEY);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    },
    async save(list) {
        const db = await this.open();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.STORE_NAME, "readwrite");
            tx.objectStore(this.STORE_NAME).put(list, this.KEY);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => reject(tx.error);
        });
    }
};

function escapeMemoryHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

async function initMemories() {
    let loaded = null;
    try {
        loaded = await MemoryDB.load();
    } catch (e) {
        console.warn("IndexedDB load skipped, falling back to localStorage:", e);
    }

    if (Array.isArray(loaded)) {
        allMemories = loaded;
    } else {
        try {
            const stored = localStorage.getItem("uap_memories");
            const parsed = stored ? JSON.parse(stored) : [];
            allMemories = Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            allMemories = [];
        }
        if (allMemories.length > 0) {
            await saveMemoriesToStorage();
        }
    }

    if (!localStorage.getItem("uap_memories_cleaned")) {
        allMemories = allMemories.filter(m => m && !LEGACY_DEFAULT_MEMORY_IDS.has(m.id));
        localStorage.setItem("uap_memories_cleaned", "true");
        await saveMemoriesToStorage();
    }

    setupMemoryDropzone();
    renderMemories();
    refreshAdminPanelIfOpen();
}

async function saveMemoriesToStorage() {
    let idbOk = false;
    try {
        await MemoryDB.save(allMemories);
        idbOk = true;
    } catch (e) {
        console.warn("IndexedDB save failed:", e);
    }

    try {
        localStorage.setItem("uap_memories", JSON.stringify(allMemories));
        return true;
    } catch (e) {
        // Keep IndexedDB as primary store when total size exceeds localStorage 5MB quota
        if (idbOk) return true;
        console.warn("Storage quota exceeded, could not persist all memories:", e);
        return false;
    }
}

function getApprovedMemories() {
    return allMemories.filter(m => m && m.status !== "pending");
}

function getPendingMemories() {
    return allMemories.filter(m => m && m.status === "pending");
}

async function approveMemory(id) {
    if (!requireAdminAction()) return;
    const idx = allMemories.findIndex(m => m.id === id);
    if (idx === -1) return;

    allMemories[idx] = { ...allMemories[idx], status: "approved" };
    await saveMemoriesToStorage();
    renderMemories();
    refreshAdminPanelIfOpen();
    showToast("✅ Memory approved and published!");
}

async function approveAllPendingMemories() {
    if (!requireAdminAction()) return;
    const pendingCount = getPendingMemories().length;
    if (pendingCount === 0) return;

    allMemories = allMemories.map(m => (m && m.status === "pending" ? { ...m, status: "approved" } : m));
    await saveMemoriesToStorage();
    renderMemories();
    refreshAdminPanelIfOpen();
    showToast(`✅ Approved and published ${pendingCount} ${pendingCount === 1 ? "memory" : "memories"}!`);
}

let memorySelectMode = false;
const selectedMemoryIds = new Set();

function syncMemorySelectionBar() {
    const validIds = new Set(allMemories.map(m => m.id));
    Array.from(selectedMemoryIds).forEach(id => {
        if (!validIds.has(id)) selectedMemoryIds.delete(id);
    });

    const bar = document.getElementById("memoryBulkBar");
    const countEl = document.getElementById("selectedMemoriesCountText");
    const delBtn = document.getElementById("deleteSelectedMemoriesBtn");
    const appBtn = document.getElementById("approveSelectedMemoriesBtn");
    const toggleBtn = document.getElementById("toggleSelectMemoriesBtn");

    const count = selectedMemoryIds.size;
    const pendingSelectedCount = Array.from(selectedMemoryIds).filter(id => {
        const mem = allMemories.find(m => m.id === id);
        return mem && mem.status === "pending";
    }).length;

    if (bar) {
        const showBar = isAdminLoggedIn() && (memorySelectMode || count > 0);
        bar.classList.toggle("is-active", showBar);
        bar.style.display = showBar ? "flex" : "none";
    }
    if (toggleBtn) {
        toggleBtn.textContent = memorySelectMode ? "✖ Exit Select" : "☑️ Select Pictures";
    }
    if (countEl) {
        countEl.textContent = `☑️ ${count} Selected`;
    }
    if (delBtn) {
        delBtn.disabled = count === 0;
        delBtn.textContent = count > 0 ? `🗑️ Delete Selected (${count})` : "🗑️ Delete Selected";
    }
    if (appBtn) {
        appBtn.style.display = pendingSelectedCount > 0 ? "inline-flex" : "none";
        appBtn.textContent = `✅ Approve Selected (${pendingSelectedCount})`;
    }
}

function toggleMemorySelectMode() {
    if (!requireAdminAction()) return;
    memorySelectMode = !memorySelectMode;
    if (!memorySelectMode) {
        selectedMemoryIds.clear();
    }
    renderMemories();
}

function toggleMemorySelection(id, event) {
    if (event) event.stopPropagation();
    if (!requireAdminAction()) return;
    if (selectedMemoryIds.has(id)) {
        selectedMemoryIds.delete(id);
    } else {
        selectedMemoryIds.add(id);
    }
    renderMemories();
    renderAdminMemoryList();
}

function selectAllVisibleMemories() {
    if (!requireAdminAction()) return;
    allMemories.forEach(m => {
        if (m && m.id) selectedMemoryIds.add(m.id);
    });
    memorySelectMode = true;
    renderMemories();
    renderAdminMemoryList();
}

function clearMemorySelection() {
    selectedMemoryIds.clear();
    memorySelectMode = false;
    renderMemories();
    renderAdminMemoryList();
}

async function approveSelectedMemories() {
    if (!requireAdminAction()) return;
    const toApprove = Array.from(selectedMemoryIds).filter(id => {
        const m = allMemories.find(item => item.id === id);
        return m && m.status === "pending";
    });
    if (toApprove.length === 0) return;

    allMemories = allMemories.map(m => (selectedMemoryIds.has(m.id) && m.status === "pending"
        ? { ...m, status: "approved" }
        : m));
    await saveMemoriesToStorage();
    selectedMemoryIds.clear();
    memorySelectMode = false;
    renderMemories();
    refreshAdminPanelIfOpen();
    showToast(`✅ Approved ${toApprove.length} selected ${toApprove.length === 1 ? "photo" : "photos"}!`);
}

function deleteSelectedMemories() {
    if (!requireAdminAction()) return;
    const count = selectedMemoryIds.size;
    if (count === 0) {
        showToast("⚠️ Select at least 1 picture first.");
        return;
    }

    requestTypedDelete(`${count} selected ${count === 1 ? "picture" : "pictures"}`, async () => {
        allMemories = allMemories.filter(m => !selectedMemoryIds.has(m.id));
        selectedMemoryIds.clear();
        memorySelectMode = false;
        await saveMemoriesToStorage();
        renderMemories();
        refreshAdminPanelIfOpen();
        closeMemoryViewerModal();
        showToast(`🗑️ Deleted ${count} selected ${count === 1 ? "picture" : "pictures"}!`);
    });
}

function handleMemoryCardThumbClick(id) {
    if (memorySelectMode && isAdminLoggedIn()) {
        toggleMemorySelection(id);
        return;
    }
    openMemoryFullscreenModal(id);
}

function renderMemories() {
    const grid = document.getElementById("memoriesGrid");
    const noMemMsg = document.getElementById("noMemoriesMsg");
    const countPill = document.getElementById("memoriesCountPill");
    const pendingHint = document.getElementById("pendingMemoriesHint");
    const pendingWrapper = document.getElementById("pendingMemoriesWrapper");
    const pendingGrid = document.getElementById("pendingMemoriesGrid");
    const pendingCountPill = document.getElementById("pendingMemoriesCountPill");

    syncMemorySelectionBar();

    const approved = getApprovedMemories();
    const pending = getPendingMemories();

    if (countPill) {
        const label = approved.length === 1 ? "Memory Published" : "Memories Published";
        countPill.textContent = `📸 ${approved.length} ${label}`;
    }

    if (pendingHint) {
        if (pending.length > 0) {
            pendingHint.textContent = `⏳ ${pending.length} Pending Approval`;
            pendingHint.style.display = "inline-flex";
        } else {
            pendingHint.style.display = "none";
        }
    }

    if (pendingWrapper && pendingGrid) {
        pendingGrid.innerHTML = "";
        if (pending.length > 0) {
            pendingWrapper.classList.add("has-pending");
            if (pendingCountPill) pendingCountPill.textContent = `${pending.length} Pending Review`;
            pending.forEach(mem => {
                const isSelected = selectedMemoryIds.has(mem.id);
                const card = document.createElement("div");
                card.className = `memory-card is-pending${isSelected ? " is-selected" : ""}`;
                const safeTitle = escapeMemoryHtml(mem.title);
                const safeDesc = escapeMemoryHtml(mem.description || "");
                const safeDate = escapeMemoryHtml(mem.date);
                const dateTag = mem.date ? `<span class="memory-date-tag">📅 ${safeDate}</span>` : "";
                card.innerHTML = `
                    <div class="memory-thumb-wrapper" onclick="handleMemoryCardThumbClick('${mem.id}')">
                        <label class="memory-select-badge admin-only" onclick="event.stopPropagation()">
                            <input type="checkbox" ${isSelected ? "checked" : ""} onchange="toggleMemorySelection('${mem.id}', event)" title="Select photo">
                        </label>
                        <img src="${mem.photo}" alt="${safeTitle || "Campus Memory"}" loading="lazy" onerror="this.src='Photo/background 1.png'">
                        ${dateTag}
                        <div class="memory-hover-overlay">
                            <span>${memorySelectMode ? "☑️ Click to Select / Deselect" : "⛶ Click to Preview Full Screen"}</span>
                        </div>
                    </div>
                    <div class="memory-content">
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
                            ${safeTitle ? `<h3 class="memory-title" style="margin:0;" onclick="openMemoryViewerModal('${mem.id}')">${safeTitle}</h3>` : `<span style="font-size:0.82rem; color:var(--text-muted);" onclick="openMemoryViewerModal('${mem.id}')">📸 Photo Submission</span>`}
                            <span class="memory-pending-badge">⏳ Pending</span>
                        </div>
                        ${mem.submittedBy ? `<p class="memory-submitted-by">👤 Submitted by: ${escapeMemoryHtml(mem.submittedBy)}</p>` : ""}
                        ${safeDesc ? `<p class="memory-desc">${safeDesc}</p>` : ""}
                        <div class="memory-footer-actions">
                            <button class="btn-mem-action btn-mem-approve" onclick="approveMemory('${mem.id}')" title="Approve and show in gallery">
                                ✅ Approve
                            </button>
                            <button class="btn-mem-action btn-mem-edit" onclick="openEditMemoryModal('${mem.id}')" title="Edit before approving">
                                ✏️ Edit
                            </button>
                            <button class="btn-mem-action btn-mem-delete" onclick="deleteMemory('${mem.id}')" title="Reject / Delete submission">
                                ❌ Reject
                            </button>
                        </div>
                    </div>
                `;
                pendingGrid.appendChild(card);
            });
        } else {
            pendingWrapper.classList.remove("has-pending");
        }
    }

    if (!grid) return;
    grid.innerHTML = "";

    if (approved.length === 0) {
        grid.style.display = "none";
        if (noMemMsg) noMemMsg.style.display = "block";
        return;
    }

    grid.style.display = "grid";
    if (noMemMsg) noMemMsg.style.display = "none";

    approved.forEach(mem => {
        const isSelected = selectedMemoryIds.has(mem.id);
        const card = document.createElement("div");
        card.className = `memory-card${isSelected ? " is-selected" : ""}`;

        const safeTitle = escapeMemoryHtml(mem.title);
        const safeDesc = escapeMemoryHtml(mem.description || "");
        const safeDate = escapeMemoryHtml(mem.date);
        const dateTag = mem.date ? `<span class="memory-date-tag">📅 ${safeDate}</span>` : "";

        const hasMeta = Boolean(safeTitle || mem.submittedBy || safeDesc);

        card.innerHTML = `
            <div class="memory-thumb-wrapper" onclick="handleMemoryCardThumbClick('${mem.id}')">
                <label class="memory-select-badge admin-only" onclick="event.stopPropagation()">
                    <input type="checkbox" ${isSelected ? "checked" : ""} onchange="toggleMemorySelection('${mem.id}', event)" title="Select photo">
                </label>
                <img src="${mem.photo}" alt="${safeTitle || "Campus Memory"}" loading="lazy" onerror="this.src='Photo/background 1.png'">
                ${dateTag}
                <div class="memory-hover-overlay">
                    <span>${memorySelectMode ? "☑️ Click to Select / Deselect" : "⛶ Click for Full Screen"}</span>
                </div>
            </div>
            <div class="memory-content${hasMeta ? "" : " no-meta"}">
                ${safeTitle ? `<h3 class="memory-title" onclick="openMemoryViewerModal('${mem.id}')">${safeTitle}</h3>` : ""}
                ${mem.submittedBy ? `<p class="memory-submitted-by">📸 By ${escapeMemoryHtml(mem.submittedBy)}</p>` : ""}
                ${safeDesc ? `<p class="memory-desc">${safeDesc}</p>` : ""}
                <div class="memory-footer-actions admin-only">
                    <button class="btn-mem-action btn-mem-edit" onclick="openEditMemoryModal('${mem.id}')" title="Edit Caption, Date or Photo">
                        ✏️ Edit
                    </button>
                    <button class="btn-mem-action btn-mem-delete" onclick="deleteMemory('${mem.id}')" title="Delete Memory">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

let hasReviewedQueuedPhotos = false;

function openAddMemoryModal() {
    const modal = document.getElementById("memoryFormModal");
    if (!modal) return;

    const isAdmin = isAdminLoggedIn();

    document.getElementById("memoryEditId").value = "";
    document.getElementById("memInputTitle").value = "";
    document.getElementById("memInputDate").value = "";
    const subInput = document.getElementById("memInputSubmittedBy");
    if (subInput) subInput.value = "";
    document.getElementById("memInputDesc").value = "";
    const fileInput = document.getElementById("memInputFile");
    if (fileInput) {
        fileInput.value = "";
        fileInput.multiple = true;
    }
    document.getElementById("memInputUrl").value = "";
    currentMemoryPhotoData = "";
    queuedMemoryItems = [];
    currentSideReviewIdx = 0;
    hasReviewedQueuedPhotos = false;

    const titleEl = document.getElementById("memoryFormTitle");
    if (titleEl) {
        titleEl.textContent = isAdmin ? "Add Campus Memories" : "Submit Campus Memories";
    }
    const subTitleEl = document.getElementById("memoryFormSubtitle");
    if (subTitleEl) {
        subTitleEl.textContent = isAdmin
            ? "Upload up to 50 photos on the left and review them side-by-side on the right"
            : "Upload up to 50 photos on the left, review on the right, then submit for Admin approval";
    }
    const submitBtn = document.getElementById("saveMemorySubmitBtn");
    if (submitBtn) {
        submitBtn.disabled = false;
    }

    syncMemorySubmitButtonState();
    renderQueuedMemoryBatch();
    updateMemoryPreview("");
    renderSideReviewPanel(0);
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => {
        const titleInput = document.getElementById("memInputTitle");
        if (titleInput) titleInput.focus();
    }, 50);
}

function openEditMemoryModal(id) {
    if (!requireAdminAction()) return;
    const memory = allMemories.find(m => m.id === id);
    if (!memory) return;

    closeMemoryViewerModal();

    const modal = document.getElementById("memoryFormModal");
    if (!modal) return;

    document.getElementById("memoryEditId").value = memory.id;
    document.getElementById("memInputTitle").value = memory.title || "";
    document.getElementById("memInputDate").value = memory.date || "";
    const subInput = document.getElementById("memInputSubmittedBy");
    if (subInput) subInput.value = memory.submittedBy || "";
    document.getElementById("memInputDesc").value = memory.description || "";
    const fileInput = document.getElementById("memInputFile");
    if (fileInput) {
        fileInput.value = "";
        fileInput.multiple = false;
    }

    const urlInput = document.getElementById("memInputUrl");
    if (urlInput) {
        urlInput.value = memory.photo.startsWith("data:") ? "" : memory.photo;
    }

    queuedMemoryItems = [];
    currentSideReviewIdx = 0;
    hasReviewedQueuedPhotos = true;
    renderQueuedMemoryBatch();
    currentMemoryPhotoData = memory.photo;

    const titleEl = document.getElementById("memoryFormTitle");
    if (titleEl) {
        titleEl.textContent = "Edit Campus Memory";
    }
    const subTitleEl = document.getElementById("memoryFormSubtitle");
    if (subTitleEl) {
        subTitleEl.textContent = "Update photo, optional caption, date, or story";
    }
    const submitBtn = document.getElementById("saveMemorySubmitBtn");
    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "💾 Update Memory";
    }

    updateMemoryPreview(memory.photo);
    renderSideReviewPanel(0);
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeMemoryFormModal() {
    const modal = document.getElementById("memoryFormModal");
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "";
}

function setupMemoryDropzone() {
    const dropZone = document.getElementById("memDropZone");
    if (!dropZone || dropZone.dataset.bound) return;
    dropZone.dataset.bound = "true";

    ["dragenter", "dragover"].forEach(evtName => {
        dropZone.addEventListener(evtName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.add("drag-active");
        });
    });

    ["dragleave", "drop"].forEach(evtName => {
        dropZone.addEventListener(evtName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove("drag-active");
        });
    });

    dropZone.addEventListener("drop", (e) => {
        const files = e.dataTransfer && e.dataTransfer.files;
        if (files && files.length > 0) {
            handleMemoryFilesList(files);
        }
    });
}

let currentSideReviewIdx = 0;

function triggerMemoryFileSelect(event) {
    if (event.target && event.target.id === "memRemovePhotoBtn") return;
    const fileInput = document.getElementById("memInputFile");
    if (fileInput) fileInput.click();
}

function getSideReviewItems() {
    if (queuedMemoryItems.length > 0) {
        return queuedMemoryItems.map((item, i) => ({
            photo: item.dataUrl,
            caption: item.caption || "",
            queueIndex: i
        }));
    }
    if (currentMemoryPhotoData) {
        return [{
            photo: currentMemoryPhotoData,
            caption: (document.getElementById("memInputTitle")?.value || "").trim(),
            queueIndex: -1
        }];
    }
    return [];
}

function renderSideReviewPanel(targetIdx = currentSideReviewIdx) {
    const panel = document.getElementById("memSideReviewPanel");
    const img = document.getElementById("sideReviewImg");
    const emptyEl = document.getElementById("sideReviewEmpty");
    const counterEl = document.getElementById("sideReviewCounter");
    const prevBtn = document.getElementById("sideReviewPrevBtn");
    const nextBtn = document.getElementById("sideReviewNextBtn");
    const zoomBtn = document.getElementById("sideReviewZoomBtn");
    const removeBtn = document.getElementById("sideReviewRemoveBtn");
    const footer = document.getElementById("sideReviewFooter");
    const capInput = document.getElementById("sideReviewCaptionInput");
    const statusEl = document.getElementById("sideReviewStatusText");
    const confirmBtn = document.getElementById("sideReviewConfirmBtn");
    if (!panel || !img) return;

    const items = getSideReviewItems();
    const editId = (document.getElementById("memoryEditId")?.value || "").trim();

    if (items.length === 0) {
        currentSideReviewIdx = 0;
        panel.classList.remove("is-reviewed", "needs-attention");
        img.style.display = "none";
        img.src = "";
        if (emptyEl) emptyEl.style.display = "block";
        if (counterEl) counterEl.textContent = "0 / 0";
        if (prevBtn) prevBtn.style.display = "none";
        if (nextBtn) nextBtn.style.display = "none";
        if (zoomBtn) zoomBtn.style.display = "none";
        if (removeBtn) removeBtn.style.display = "none";
        if (footer) footer.style.display = "none";
        return;
    }

    currentSideReviewIdx = Math.max(0, Math.min(targetIdx, items.length - 1));
    const current = items[currentSideReviewIdx];

    img.src = current.photo;
    img.style.display = "block";
    img.title = "Click to zoom full screen";
    img.onclick = () => openPreUploadReviewModal(currentSideReviewIdx);
    img.onerror = () => { img.src = "Photo/background 1.png"; };

    if (emptyEl) emptyEl.style.display = "none";
    if (counterEl) counterEl.textContent = `${currentSideReviewIdx + 1} / ${items.length}`;
    if (prevBtn) prevBtn.style.display = items.length > 1 ? "flex" : "none";
    if (nextBtn) nextBtn.style.display = items.length > 1 ? "flex" : "none";
    if (zoomBtn) zoomBtn.style.display = "inline-flex";
    if (removeBtn) removeBtn.style.display = editId ? "none" : "inline-flex";
    if (footer) footer.style.display = "flex";

    if (capInput) {
        capInput.value = current.queueIndex >= 0
            ? (queuedMemoryItems[current.queueIndex]?.caption || "")
            : (document.getElementById("memInputTitle")?.value || "");
    }

    const confirmRow = footer?.querySelector(".mem-side-confirm-row");
    if (editId) {
        panel.classList.remove("needs-attention");
        panel.classList.add("is-reviewed");
        if (confirmRow) confirmRow.style.display = "none";
    } else {
        if (confirmRow) confirmRow.style.display = "flex";
        panel.classList.toggle("is-reviewed", hasReviewedQueuedPhotos);
        if (hasReviewedQueuedPhotos) panel.classList.remove("needs-attention");
        if (statusEl) {
            statusEl.textContent = hasReviewedQueuedPhotos
                ? "✅ Photos reviewed & ready"
                : "⏳ Check photos, then confirm review";
            statusEl.classList.toggle("ok", hasReviewedQueuedPhotos);
        }
        if (confirmBtn) {
            confirmBtn.textContent = hasReviewedQueuedPhotos ? "✅ Reviewed" : "✅ Confirm Review";
            confirmBtn.disabled = hasReviewedQueuedPhotos;
        }
    }
}

function selectSideReviewPhoto(idx) {
    currentSideReviewIdx = idx;
    renderSideReviewPanel(idx);
    renderQueuedMemoryBatch();
}

function navigateSideReview(delta) {
    const items = getSideReviewItems();
    if (!items.length) return;
    currentSideReviewIdx = (currentSideReviewIdx + delta + items.length) % items.length;
    renderSideReviewPanel(currentSideReviewIdx);
    renderQueuedMemoryBatch();
}

function handleSideCaptionInput(val) {
    const items = getSideReviewItems();
    const current = items[currentSideReviewIdx];
    if (!current) return;
    if (current.queueIndex >= 0 && queuedMemoryItems[current.queueIndex]) {
        queuedMemoryItems[current.queueIndex].caption = val;
        const batchInputs = document.querySelectorAll("#memBatchGrid .mem-batch-cap-input");
        if (batchInputs[current.queueIndex]) {
            batchInputs[current.queueIndex].value = val;
        }
    } else {
        const titleInput = document.getElementById("memInputTitle");
        if (titleInput) titleInput.value = val;
    }
}

function removeSideReviewPhoto(event) {
    if (event) event.stopPropagation();
    const items = getSideReviewItems();
    const current = items[currentSideReviewIdx];
    if (!current) return;
    if (current.queueIndex >= 0) {
        removeQueuedMemoryItem(current.queueIndex);
        showToast("🗑️ Photo removed from upload list.");
    } else {
        clearMemoryPhoto();
        showToast("🗑️ Photo removed.");
    }
}

function confirmSideReview() {
    const items = getSideReviewItems();
    if (items.length === 0) {
        showToast("⚠️ Select at least 1 photo first.");
        return;
    }
    hasReviewedQueuedPhotos = true;
    const panel = document.getElementById("memSideReviewPanel");
    if (panel) panel.classList.remove("needs-attention");
    renderSideReviewPanel(currentSideReviewIdx);
    syncMemorySubmitButtonState();
    showToast("✅ Photos reviewed! Click Submit / Publish when ready.");
}

function clearMemoryPhoto(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    currentMemoryPhotoData = "";
    queuedMemoryItems = [];
    currentSideReviewIdx = 0;
    hasReviewedQueuedPhotos = false;
    const fileInput = document.getElementById("memInputFile");
    if (fileInput) fileInput.value = "";
    const urlInput = document.getElementById("memInputUrl");
    if (urlInput) urlInput.value = "";
    renderQueuedMemoryBatch();
    updateMemoryPreview("");
    renderSideReviewPanel(0);
    syncMemorySubmitButtonState();
}

function removeQueuedMemoryItem(idx) {
    if (idx < 0 || idx >= queuedMemoryItems.length) return;
    queuedMemoryItems.splice(idx, 1);
    if (queuedMemoryItems.length === 1) {
        currentMemoryPhotoData = queuedMemoryItems[0].dataUrl;
        updateMemoryPreview(currentMemoryPhotoData);
    } else if (queuedMemoryItems.length === 0) {
        currentMemoryPhotoData = "";
        hasReviewedQueuedPhotos = false;
        updateMemoryPreview("");
    }
    if (currentSideReviewIdx >= queuedMemoryItems.length) {
        currentSideReviewIdx = Math.max(0, queuedMemoryItems.length - 1);
    }
    renderQueuedMemoryBatch();
    renderSideReviewPanel(currentSideReviewIdx);
    syncMemorySubmitButtonState();
}

function updateQueuedMemoryCaption(idx, val) {
    if (queuedMemoryItems[idx]) {
        queuedMemoryItems[idx].caption = val;
        if (currentSideReviewIdx === idx) {
            const sideCap = document.getElementById("sideReviewCaptionInput");
            if (sideCap && sideCap.value !== val) sideCap.value = val;
        }
    }
}

function renderQueuedMemoryBatch() {
    const wrap = document.getElementById("memBatchPreviewWrap");
    const grid = document.getElementById("memBatchGrid");
    const countText = document.getElementById("memBatchCountText");
    if (!wrap || !grid) return;

    if (queuedMemoryItems.length === 0) {
        wrap.style.display = "none";
        grid.innerHTML = "";
        return;
    }

    wrap.style.display = "block";
    if (countText) {
        countText.textContent = `📸 ${queuedMemoryItems.length} / ${MAX_MEMORIES_BATCH} Photos Selected`;
    }

    grid.innerHTML = queuedMemoryItems.map((item, idx) => `
        <div class="mem-batch-item${idx === currentSideReviewIdx ? " is-active" : ""}">
            <img src="${item.dataUrl}" alt="Photo ${idx + 1}" class="mem-batch-thumb" onclick="selectSideReviewPhoto(${idx})" title="Show in side review">
            <button type="button" class="mem-batch-remove" onclick="removeQueuedMemoryItem(${idx})" title="Remove photo">&times;</button>
            <input type="text" class="mem-batch-cap-input" placeholder="Caption (opt.)" maxlength="80" value="${escapeMemoryHtml(item.caption || "")}" oninput="updateQueuedMemoryCaption(${idx}, this.value)">
        </div>
    `).join("");
}

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = () => reject(new Error("Read error"));
        reader.readAsDataURL(file);
    });
}

function loadMemoryImageFile(file) {
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) {
        showToast("⚠️ Please choose a valid image file (JPG, PNG, WEBP, etc.).");
        return;
    }
    if (file.size > 15 * 1024 * 1024) {
        showToast("⚠️ Image size is too large (Max: 15MB)");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        currentMemoryPhotoData = e.target.result;
        updateMemoryPreview(currentMemoryPhotoData);
        renderSideReviewPanel(0);
        const urlInput = document.getElementById("memInputUrl");
        if (urlInput) urlInput.value = "";
    };
    reader.onerror = function() {
        showToast("⚠️ Could not read the selected image file.");
    };
    reader.readAsDataURL(file);
}

async function handleMemoryFilesList(fileList) {
    const editId = (document.getElementById("memoryEditId")?.value || "").trim();
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    if (editId) {
        loadMemoryImageFile(files[0]);
        return;
    }

    const availableSlots = MAX_MEMORIES_BATCH - queuedMemoryItems.length;
    if (availableSlots <= 0) {
        showToast(`⚠️ Maximum ${MAX_MEMORIES_BATCH} photos can be uploaded at once.`);
        return;
    }

    let capped = files.slice(0, availableSlots);
    if (files.length > availableSlots) {
        showToast(`ℹ️ Maximum ${MAX_MEMORIES_BATCH} photos per upload — selected first ${availableSlots}.`);
    }

    const urlInput = document.getElementById("memInputUrl");
    if (urlInput) urlInput.value = "";

    let skipped = 0;
    for (const file of capped) {
        if (!file.type || !file.type.startsWith("image/") || file.size > 15 * 1024 * 1024) {
            skipped++;
            continue;
        }
        try {
            const rawUrl = await readFileAsDataUrl(file);
            const compressed = await resizeImageBeforeSave(rawUrl, 1200, 900, 0.8);
            queuedMemoryItems.push({
                id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                dataUrl: compressed,
                caption: ""
            });
        } catch (err) {
            skipped++;
        }
    }

    if (skipped > 0) {
        showToast(`⚠️ Skipped ${skipped} invalid or oversized (>15MB) file(s).`);
    }

    hasReviewedQueuedPhotos = false;

    if (queuedMemoryItems.length === 1) {
        currentMemoryPhotoData = queuedMemoryItems[0].dataUrl;
        updateMemoryPreview(currentMemoryPhotoData);
    } else if (queuedMemoryItems.length > 1) {
        currentMemoryPhotoData = "";
        updateMemoryPreview("");
    }
    renderQueuedMemoryBatch();
    renderSideReviewPanel(currentSideReviewIdx);
    syncMemorySubmitButtonState();
}

function handleMemoryFileSelect(event) {
    if (event.target && event.target.files) {
        handleMemoryFilesList(event.target.files);
    }
}

function syncMemorySubmitButtonState() {
    const submitBtn = document.getElementById("saveMemorySubmitBtn");
    const editId = (document.getElementById("memoryEditId")?.value || "").trim();
    const isAdmin = isAdminLoggedIn();
    if (!submitBtn) return;

    if (editId) {
        submitBtn.textContent = "💾 Update Memory";
        return;
    }

    const hasPhotos = queuedMemoryItems.length > 0 || Boolean(currentMemoryPhotoData);
    if (hasPhotos && !hasReviewedQueuedPhotos) {
        submitBtn.textContent = "👉 Confirm Side Review First";
    } else {
        submitBtn.textContent = isAdmin ? "💾 Publish Photos" : "📤 Submit for Approval";
    }
}

function handleMemoryUrlInput(event) {
    const val = event.target.value.trim();
    hasReviewedQueuedPhotos = false;
    currentSideReviewIdx = 0;
    if (val) {
        queuedMemoryItems = [];
        renderQueuedMemoryBatch();
        currentMemoryPhotoData = val;
        updateMemoryPreview(val);
        const fileInput = document.getElementById("memInputFile");
        if (fileInput) fileInput.value = "";
    } else if (queuedMemoryItems.length === 0) {
        const fileInput = document.getElementById("memInputFile");
        if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
            currentMemoryPhotoData = "";
            updateMemoryPreview("");
        }
    }
    renderSideReviewPanel(0);
    syncMemorySubmitButtonState();
}

function updateMemoryPreview(photoUrl) {
    const img = document.getElementById("memPreviewImg");
    const placeholder = document.getElementById("memPreviewPlaceholder");
    const dropZone = document.getElementById("memDropZone");
    const removeBtn = document.getElementById("memRemovePhotoBtn");
    const statusEl = document.getElementById("memPreviewStatus");

    if (statusEl) {
        statusEl.style.display = "none";
        statusEl.textContent = "";
    }

    if (photoUrl && photoUrl.trim() !== "") {
        if (img) {
            img.onload = () => {
                if (statusEl) statusEl.style.display = "none";
                if (dropZone) dropZone.classList.add("has-image");
            };
            img.onerror = () => {
                img.style.display = "none";
                if (placeholder) placeholder.style.display = "block";
                if (dropZone) dropZone.classList.remove("has-image");
                if (statusEl) {
                    statusEl.textContent = "⚠️ Unable to load image from this URL/path";
                    statusEl.style.display = "block";
                }
            };
            img.src = photoUrl;
            img.style.display = "block";
        }
        if (placeholder) placeholder.style.display = "none";
        if (removeBtn) removeBtn.style.display = "flex";
    } else {
        if (img) {
            img.onload = null;
            img.onerror = null;
            img.src = "";
            img.style.display = "none";
        }
        if (placeholder) placeholder.style.display = "block";
        if (dropZone) dropZone.classList.remove("has-image");
        if (removeBtn) removeBtn.style.display = "none";
    }
}

function resizeImageBeforeSave(dataUrl, maxWidth = 1200, maxHeight = 900, quality = 0.82) {
    return new Promise((resolve) => {
        if (!dataUrl || !dataUrl.startsWith("data:image/")) {
            return resolve(dataUrl);
        }
        const img = new Image();
        img.onload = () => {
            let width = img.width;
            let height = img.height;

            if (width > maxWidth || height > maxHeight) {
                if (width / height > maxWidth / maxHeight) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                } else {
                    width = Math.round((width * maxHeight) / height);
                    height = maxHeight;
                }
            }

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);
            const compressed = canvas.toDataURL("image/jpeg", quality);
            resolve(compressed);
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
    });
}

async function handleMemoryFormSubmit(event) {
    event.preventDefault();

    const titleInput = document.getElementById("memInputTitle");
    const dateInput = document.getElementById("memInputDate");
    const subInput = document.getElementById("memInputSubmittedBy");
    const descInput = document.getElementById("memInputDesc");
    const editIdInput = document.getElementById("memoryEditId");
    const submitBtn = document.getElementById("saveMemorySubmitBtn");

    const sharedTitle = titleInput ? titleInput.value.trim() : "";
    const date = dateInput ? dateInput.value.trim() : "";
    const submittedBy = subInput ? subInput.value.trim() : "";
    const desc = descInput ? descInput.value.trim() : "";
    const editId = editIdInput ? editIdInput.value.trim() : "";

    if (editId && !requireAdminAction()) return;

    const isAdmin = isAdminLoggedIn();

    if (!editId && queuedMemoryItems.length === 0 && !currentMemoryPhotoData) {
        showToast("⚠️ Please select at least 1 photo (up to 50) or paste an image URL.");
        return;
    }
    if (editId && !currentMemoryPhotoData) {
        showToast("⚠️ Please select a photo or paste a valid image URL.");
        return;
    }

    if (!editId && !hasReviewedQueuedPhotos) {
        const panel = document.getElementById("memSideReviewPanel");
        if (panel) {
            panel.classList.add("needs-attention");
            panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        renderSideReviewPanel(currentSideReviewIdx);
        showToast("👉 Review your photo(s) on the right side and click 'Confirm Review' first!");
        return;
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "⏳ Saving...";
    }

    try {
        const previousMemories = [...allMemories];

        if (editId) {
            const finalPhoto = await resizeImageBeforeSave(currentMemoryPhotoData);
            const idx = allMemories.findIndex(m => m.id === editId);
            if (idx !== -1) {
                allMemories[idx] = {
                    ...allMemories[idx],
                    title: sharedTitle,
                    date: date,
                    submittedBy: submittedBy,
                    description: desc,
                    photo: finalPhoto
                };
            }
        } else if (queuedMemoryItems.length > 0) {
            const defaultDate = date || new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" });
            const baseNow = Date.now();
            const newEntries = queuedMemoryItems.map((item, idx) => ({
                id: `mem-${baseNow}-${idx}`,
                title: (item.caption || "").trim() || sharedTitle,
                date: defaultDate,
                submittedBy: submittedBy,
                description: desc,
                photo: item.dataUrl,
                status: isAdmin ? "approved" : "pending"
            }));
            allMemories = [...newEntries.reverse(), ...allMemories];
        } else {
            const finalPhoto = await resizeImageBeforeSave(currentMemoryPhotoData);
            const newMem = {
                id: "mem-" + Date.now(),
                title: sharedTitle,
                date: date || new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
                submittedBy: submittedBy,
                description: desc,
                photo: finalPhoto,
                status: isAdmin ? "approved" : "pending"
            };
            allMemories.unshift(newMem);
        }

        const saved = await saveMemoriesToStorage();
        if (!saved) {
            allMemories = previousMemories;
            showToast("⚠️ Could not save photos in browser storage.");
            return;
        }

        const uploadedCount = editId ? 1 : (queuedMemoryItems.length > 0 ? queuedMemoryItems.length : 1);
        if (editId) {
            showToast("✅ Memory updated successfully!");
        } else if (isAdmin) {
            showToast(`🎉 Published ${uploadedCount} ${uploadedCount === 1 ? "memory" : "memories"} to gallery!`);
        } else {
            showToast(`⏳ Submitted ${uploadedCount} ${uploadedCount === 1 ? "photo" : "photos"} for Admin approval!`);
        }

        queuedMemoryItems = [];
        renderQueuedMemoryBatch();
        renderMemories();
        refreshAdminPanelIfOpen();
        closeMemoryFormModal();
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = editId
                ? "💾 Update Memory"
                : (isAdmin ? "💾 Publish Photos" : "📤 Submit for Approval");
        }
    }
}

function deleteMemory(id) {
    if (!requireAdminAction()) return;
    const memory = allMemories.find(m => m.id === id);
    const title = memory && memory.title ? `"${memory.title}"` : "this photo";

    requestTypedDelete(title, async () => {
        allMemories = allMemories.filter(m => m.id !== id);
        await saveMemoriesToStorage();
        renderMemories();
        refreshAdminPanelIfOpen();
        closeMemoryViewerModal();
        showToast("🗑️ Memory deleted successfully!");
    });
}

function getViewableMemoriesList(memory) {
    if (memory && memory.status === "pending" && isAdminLoggedIn()) {
        return getPendingMemories();
    }
    return getApprovedMemories();
}

// Viewer modal for single memory in detail
function openMemoryViewerModal(id) {
    const memory = allMemories.find(m => m.id === id);
    if (!memory) return;
    if (memory.status === "pending" && !isAdminLoggedIn()) return;

    const list = getViewableMemoriesList(memory);
    const idx = list.findIndex(m => m.id === id);
    if (idx === -1) return;

    const modal = document.getElementById("memoryViewerModal");
    if (!modal) return;

    const img = document.getElementById("viewerImg");
    if (img) {
        img.src = memory.photo;
        img.alt = memory.title || "Campus Memory";
        img.style.cursor = "zoom-in";
        img.title = "Click for Full Screen";
        img.onerror = () => { img.src = "Photo/background 1.png"; };
        img.onclick = () => {
            closeMemoryViewerModal();
            openMemoryFullscreenModal(memory.id);
        };
    }

    const fsBtn = document.getElementById("viewerFullscreenBtn");
    if (fsBtn) {
        fsBtn.onclick = () => {
            closeMemoryViewerModal();
            openMemoryFullscreenModal(memory.id);
        };
    }

    const titleEl = document.getElementById("viewerTitle");
    if (titleEl) titleEl.textContent = memory.title || "Campus Memory";

    const dateTag = document.getElementById("viewerDateTag");
    if (dateTag) dateTag.textContent = memory.date ? `📅 ${memory.date}` : "📅 Campus Memory";

    const descEl = document.getElementById("viewerDesc");
    if (descEl) {
        const subText = memory.submittedBy ? `Submitted by: ${memory.submittedBy}\n\n` : "";
        descEl.textContent = `${subText}${memory.description || "Cherished campus moments captured with classmates."}`;
    }

    const prevBtn = document.getElementById("viewerPrevBtn");
    const nextBtn = document.getElementById("viewerNextBtn");
    const hasMultiple = list.length > 1;
    if (prevBtn) {
        prevBtn.style.display = hasMultiple ? "flex" : "none";
        prevBtn.onclick = (e) => {
            e.stopPropagation();
            const prevIdx = (idx - 1 + list.length) % list.length;
            openMemoryViewerModal(list[prevIdx].id);
        };
    }
    if (nextBtn) {
        nextBtn.style.display = hasMultiple ? "flex" : "none";
        nextBtn.onclick = (e) => {
            e.stopPropagation();
            const nextIdx = (idx + 1) % list.length;
            openMemoryViewerModal(list[nextIdx].id);
        };
    }

    const editBtn = document.getElementById("viewerEditBtn");
    if (editBtn) {
        editBtn.onclick = () => openEditMemoryModal(memory.id);
    }

    const delBtn = document.getElementById("viewerDeleteBtn");
    if (delBtn) {
        delBtn.onclick = () => deleteMemory(memory.id);
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeMemoryViewerModal() {
    const modal = document.getElementById("memoryViewerModal");
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "";
}

// True Fullscreen Lightbox for Campus Memories (supports both Gallery view & Pre-Upload Review)
let currentFullscreenMemoryIdx = 0;
let currentFullscreenList = [];
let fullscreenMode = "gallery";

function openMemoryFullscreenModal(id) {
    const memory = allMemories.find(m => m.id === id);
    if (!memory) return;
    if (memory.status === "pending" && !isAdminLoggedIn()) return;

    fullscreenMode = "gallery";
    currentFullscreenList = getViewableMemoriesList(memory);
    const idx = currentFullscreenList.findIndex(m => m.id === id);
    if (idx === -1) return;
    currentFullscreenMemoryIdx = idx;

    const modal = document.getElementById("memoryFullscreenModal");
    if (!modal) return;

    const img = document.getElementById("fsMemoryImg");
    if (img) {
        img.src = memory.photo;
        img.alt = memory.title || "Campus Memory";
        img.onerror = () => { img.src = "Photo/background 1.png"; };
    }

    const counterEl = document.getElementById("fsMemoryCounter");
    if (counterEl) counterEl.textContent = `${idx + 1} / ${currentFullscreenList.length}`;

    const titleEl = document.getElementById("fsMemoryTitle");
    if (titleEl) titleEl.textContent = memory.title || "Campus Memory";

    const dateEl = document.getElementById("fsMemoryDate");
    if (dateEl) dateEl.textContent = memory.date ? `📅 ${memory.date}` : "";

    const descEl = document.getElementById("fsMemoryDesc");
    if (descEl) descEl.textContent = memory.description || "";

    const removePreBtn = document.getElementById("fsRemovePreuploadBtn");
    if (removePreBtn) removePreBtn.style.display = "none";

    const confirmSubmitBtn = document.getElementById("fsConfirmSubmitBtn");
    if (confirmSubmitBtn) confirmSubmitBtn.style.display = "none";

    const detailsBtn = document.getElementById("fsDetailsBtn");
    if (detailsBtn) {
        detailsBtn.style.display = "inline-flex";
        detailsBtn.onclick = (e) => {
            e.stopPropagation();
            closeMemoryFullscreenModal();
            openMemoryViewerModal(memory.id);
        };
    }

    const closeBtn = document.getElementById("fsCloseBtn");
    if (closeBtn) closeBtn.textContent = "× Close";

    const hasMultiple = currentFullscreenList.length > 1;
    const prevBtn = document.getElementById("fsPrevBtn");
    const nextBtn = document.getElementById("fsNextBtn");
    if (prevBtn) {
        prevBtn.style.display = hasMultiple ? "flex" : "none";
        prevBtn.onclick = (e) => {
            e.stopPropagation();
            navigateMemoryFullscreen(-1);
        };
    }
    if (nextBtn) {
        nextBtn.style.display = hasMultiple ? "flex" : "none";
        nextBtn.onclick = (e) => {
            e.stopPropagation();
            navigateMemoryFullscreen(1);
        };
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function openPreUploadReviewModal(index = 0) {
    const items = queuedMemoryItems.length > 0
        ? queuedMemoryItems.map((item, i) => ({
            photo: item.dataUrl,
            caption: (item.caption || "").trim(),
            queueIndex: i
        }))
        : (currentMemoryPhotoData ? [{ photo: currentMemoryPhotoData, caption: "", queueIndex: -1 }] : []);

    if (items.length === 0) {
        showToast("⚠️ Select at least 1 photo first to review.");
        return;
    }

    hasReviewedQueuedPhotos = true;
    syncMemorySubmitButtonState();

    const safeIdx = Math.max(0, Math.min(index, items.length - 1));
    fullscreenMode = "preupload";
    currentFullscreenList = items;
    currentFullscreenMemoryIdx = safeIdx;

    const currentItem = items[safeIdx];
    const sharedTitle = (document.getElementById("memInputTitle")?.value || "").trim();
    const sharedDate = (document.getElementById("memInputDate")?.value || "").trim();
    const sharedDesc = (document.getElementById("memInputDesc")?.value || "").trim();

    const modal = document.getElementById("memoryFullscreenModal");
    if (!modal) return;

    const img = document.getElementById("fsMemoryImg");
    if (img) {
        img.src = currentItem.photo;
        img.alt = `Pre-Upload Review Photo ${safeIdx + 1}`;
        img.onerror = () => { img.src = "Photo/background 1.png"; };
    }

    const counterEl = document.getElementById("fsMemoryCounter");
    if (counterEl) counterEl.textContent = `Review ${safeIdx + 1} / ${items.length}`;

    const titleEl = document.getElementById("fsMemoryTitle");
    if (titleEl) {
        const displayTitle = currentItem.caption || sharedTitle || `Selected Photo #${safeIdx + 1}`;
        titleEl.textContent = displayTitle;
    }

    const dateEl = document.getElementById("fsMemoryDate");
    if (dateEl) dateEl.textContent = sharedDate ? `📅 ${sharedDate}` : "Before Upload Review";

    const descEl = document.getElementById("fsMemoryDesc");
    if (descEl) descEl.textContent = sharedDesc || "Inspect your photo(s) before submitting. Remove any unwanted photo or click Confirm & Submit.";

    const detailsBtn = document.getElementById("fsDetailsBtn");
    if (detailsBtn) detailsBtn.style.display = "none";

    const removePreBtn = document.getElementById("fsRemovePreuploadBtn");
    if (removePreBtn) {
        removePreBtn.style.display = "inline-flex";
    }

    const confirmSubmitBtn = document.getElementById("fsConfirmSubmitBtn");
    if (confirmSubmitBtn) {
        confirmSubmitBtn.style.display = "inline-flex";
        confirmSubmitBtn.textContent = isAdminLoggedIn()
            ? `💾 Confirm & Publish (${items.length})`
            : `📤 Confirm & Submit (${items.length})`;
    }

    const closeBtn = document.getElementById("fsCloseBtn");
    if (closeBtn) closeBtn.textContent = "← Back to Form";

    const hasMultiple = items.length > 1;
    const prevBtn = document.getElementById("fsPrevBtn");
    const nextBtn = document.getElementById("fsNextBtn");
    if (prevBtn) {
        prevBtn.style.display = hasMultiple ? "flex" : "none";
        prevBtn.onclick = (e) => {
            e.stopPropagation();
            navigateMemoryFullscreen(-1);
        };
    }
    if (nextBtn) {
        nextBtn.style.display = hasMultiple ? "flex" : "none";
        nextBtn.onclick = (e) => {
            e.stopPropagation();
            navigateMemoryFullscreen(1);
        };
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

async function confirmAndSubmitReviewedMemories(event) {
    if (event) event.stopPropagation();
    hasReviewedQueuedPhotos = true;
    closeMemoryFullscreenModal();
    await handleMemoryFormSubmit({ preventDefault() {} });
}

function removeCurrentPreUploadPhoto(event) {
    if (event) event.stopPropagation();
    if (fullscreenMode !== "preupload") return;

    const currentItem = currentFullscreenList[currentFullscreenMemoryIdx];
    if (!currentItem) return;

    if (queuedMemoryItems.length > 0 && currentItem.queueIndex >= 0) {
        removeQueuedMemoryItem(currentItem.queueIndex);
        if (queuedMemoryItems.length === 0) {
            closeMemoryFullscreenModal();
            showToast("🗑️ Removed photo from upload queue.");
            return;
        }
        const nextIdx = Math.min(currentFullscreenMemoryIdx, queuedMemoryItems.length - 1);
        openPreUploadReviewModal(nextIdx);
        showToast("🗑️ Photo removed from batch.");
    } else {
        clearMemoryPhoto();
        closeMemoryFullscreenModal();
        showToast("🗑️ Photo removed.");
    }
}

function navigateMemoryFullscreen(delta) {
    if (!currentFullscreenList.length) return;
    const nextIdx = (currentFullscreenMemoryIdx + delta + currentFullscreenList.length) % currentFullscreenList.length;
    if (fullscreenMode === "preupload") {
        openPreUploadReviewModal(nextIdx);
    } else {
        openMemoryFullscreenModal(currentFullscreenList[nextIdx].id);
    }
}

function handleFullscreenBackdropClick(event) {
    const modal = document.getElementById("memoryFullscreenModal");
    const stage = modal?.querySelector(".memory-fullscreen-stage");
    if (event.target === modal || event.target === stage) {
        closeMemoryFullscreenModal();
    }
}

function toggleMemoryNativeFullscreen() {
    const modal = document.getElementById("memoryFullscreenModal");
    if (!modal) return;
    if (!document.fullscreenElement) {
        if (modal.requestFullscreen) {
            modal.requestFullscreen().catch(() => {});
        }
    } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    }
}

function closeMemoryFullscreenModal() {
    if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    }
    const modal = document.getElementById("memoryFullscreenModal");
    if (modal) modal.style.display = "none";
    const formModal = document.getElementById("memoryFormModal");
    if (!formModal || formModal.style.display !== "flex") {
        document.body.style.overflow = "";
    }
}


// ================= 14. UAP CSE COVER PAGE GENERATOR =================
function getFormattedSubmissionDate() {
    const raw = (document.getElementById("coverSubmissionDate")?.value || "").trim();
    if (!raw) return "";
    const parts = raw.split("-");
    if (parts.length === 3) {
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10);
        const d = parseInt(parts[2], 10);
        if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
            const localDate = new Date(y, m - 1, d);
            return localDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
        }
    }
    return raw;
}

function initCoverPageGenerator() {
    const listEl = document.getElementById("coverGroupMembersList");
    if (listEl && listEl.children.length === 0) {
        for (let i = 0; i < 4; i++) {
            addCoverGroupMemberRow(true);
        }
    }
}

function setCoverFormat(format) {
    const formatInput = document.getElementById("coverFormatType");
    if (formatInput) formatInput.value = format;

    document.querySelectorAll("#coverFormatToggle .format-toggle-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.format === format);
    });

    const singleFields = document.getElementById("coverSingleStudentFields");
    const groupFields = document.getElementById("coverGroupFields");
    if (singleFields) singleFields.style.display = format === "single" ? "block" : "none";
    if (groupFields) groupFields.style.display = format === "group" ? "block" : "none";

    if (format === "group") {
        initCoverPageGenerator();
    }
    updateCoverPreview();
}

function addCoverGroupMemberRow(skipUpdate = false) {
    const listEl = document.getElementById("coverGroupMembersList");
    if (!listEl) return;

    const row = document.createElement("div");
    row.className = "group-member-row";
    row.innerHTML = `
        <input type="text" class="gm-name" value="" placeholder="Member Name" oninput="updateCoverPreview()">
        <input type="text" class="gm-position" value="" placeholder="Position (Optional)" oninput="updateCoverPreview()">
        <input type="text" class="gm-reg" value="" placeholder="Registration ID" oninput="updateCoverPreview()">
        <button type="button" class="btn-remove-member" onclick="removeCoverGroupMemberRow(this)" title="Remove Member">&times;</button>
    `;
    listEl.appendChild(row);
    if (!skipUpdate) updateCoverPreview();
}

function removeCoverGroupMemberRow(btn) {
    const listEl = document.getElementById("coverGroupMembersList");
    if (!listEl) return;
    if (listEl.children.length <= 1) {
        showToast("⚠️ At least 1 member row is required for Group Format.");
        return;
    }
    const row = btn.closest(".group-member-row");
    if (row) row.remove();
    updateCoverPreview();
}

function getCoverGroupMembers() {
    const rows = document.querySelectorAll("#coverGroupMembersList .group-member-row");
    return Array.from(rows).map(row => ({
        name: (row.querySelector(".gm-name")?.value || "").trim(),
        position: (row.querySelector(".gm-position")?.value || "").trim(),
        regId: (row.querySelector(".gm-reg")?.value || "").trim()
    }));
}

function openCoverPageModal(initialFormat) {
    const modal = document.getElementById("coverPageModal");
    if (!modal) return;

    if (initialFormat === "single" || initialFormat === "group") {
        setCoverFormat(initialFormat);
    } else {
        initCoverPageGenerator();
        updateCoverPreview();
    }

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeCoverPageModal() {
    const modal = document.getElementById("coverPageModal");
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "";
}

function handleCoverCourseSelect(val) {
    if (!val) return;
    if (val === "custom") {
        const codeInput = document.getElementById("coverCourseCode");
        if (codeInput) codeInput.focus();
        return;
    }
    const parts = val.split("|");
    if (parts.length === 2) {
        const codeInput = document.getElementById("coverCourseCode");
        const titleInput = document.getElementById("coverCourseTitle");
        if (codeInput) codeInput.value = parts[0];
        if (titleInput) titleInput.value = parts[1];
        updateCoverPreview();
    }
}

function getCoverFormValues() {
    const format = document.getElementById("coverFormatType")?.value || "single";
    const rawType = (document.getElementById("coverReportType")?.value || "").trim();
    const studentSem = (document.getElementById("coverStudentSemester")?.value || "").trim();
    const studentSec = (document.getElementById("coverStudentSection")?.value || "").trim();
    const studentRoll = (document.getElementById("coverStudentRoll")?.value || "").trim();
    const studentReg = (document.getElementById("coverStudentReg")?.value || "").trim();

    const semesterLineParts = [];
    if (studentSem) semesterLineParts.push(studentSem);
    if (studentSec) semesterLineParts.push(`Section ${studentSec}`);
    const semesterLine = semesterLineParts.join(", ");

    return {
        format,
        reportType: rawType ? rawType.toUpperCase() : "",
        rawType,
        title: (document.getElementById("coverAssignmentTitle")?.value || "").trim(),
        courseCode: (document.getElementById("coverCourseCode")?.value || "").trim(),
        courseTitle: (document.getElementById("coverCourseTitle")?.value || "").trim(),
        teacherName: (document.getElementById("coverTeacherName")?.value || "").trim(),
        teacherDesig: (document.getElementById("coverTeacherDesignation")?.value || "").trim(),
        studentName: (document.getElementById("coverStudentName")?.value || "").trim(),
        studentReg,
        studentRoll,
        semesterLine,
        groupName: (document.getElementById("coverGroupName")?.value || "").trim(),
        members: getCoverGroupMembers(),
        hasGroupPosition: getCoverGroupMembers().some(m => m.position !== ""),
        subDate: getFormattedSubmissionDate()
    };
}

function buildGroupMembersTableHtml(members, hasPosition, isWord, ph) {
    const tableClass = isWord ? "group-table" : "group-members-table";
    const emptyCell = isWord ? "&nbsp;" : "";
    const rowsHtml = members.map((m, idx) => `
        <tr>
            <td>${m.name || (isWord ? emptyCell : ph(`Member ${idx + 1}`))}</td>
            ${hasPosition ? `<td>${m.position || (isWord ? emptyCell : ph("Position"))}</td>` : ""}
            <td>${m.regId || (isWord ? emptyCell : ph("Reg ID"))}</td>
        </tr>
    `).join("");

    return `
        <table class="${tableClass}">
            <thead>
                <tr>
                    <th style="width:${hasPosition ? "38%" : "58%"};">Name</th>
                    ${hasPosition ? `<th style="width:34%;">Position</th>` : ""}
                    <th style="width:${hasPosition ? "28%" : "42%"};">Registration ID</th>
                </tr>
            </thead>
            <tbody>
                ${rowsHtml}
            </tbody>
        </table>
    `;
}

function updateCoverPreview() {
    const previewSheet = document.getElementById("coverPagePreviewSheet");
    if (!previewSheet) return;

    const v = getCoverFormValues();
    const ph = (text) => `<span class="cover-placeholder">${text}</span>`;

    if (v.format === "group") {
        previewSheet.className = "cover-sheet a4-page is-group";
        const courseHeader = (v.courseCode || v.courseTitle)
            ? `${v.courseCode}${v.courseCode && v.courseTitle ? " - " : ""}${v.courseTitle}`
            : ph("Course Code - Course Title");

        previewSheet.innerHTML = `
            <div class="cover-header">
                <img src="Photo/uap-group-logo.png" alt="University of Asia Pacific Logo" class="group-cover-logo" onerror="this.src='Photo/uap-cover-logo.png'">
                <div class="group-cover-course">${courseHeader}</div>
            </div>
            <hr class="group-cover-hr">

            <div>
                ${v.reportType && v.title ? `<div class="group-cover-type">${v.reportType}</div>` : ""}
                <h1 class="group-cover-title">${v.title || v.rawType || ph("Project / Assignment Title")}</h1>
            </div>

            <div>
                <div class="group-cover-section-label">Submitted to</div>
                <p class="group-cover-teacher-name">${v.teacherName || ph("Teacher's Name")}</p>
                <p class="group-cover-teacher-line">${v.teacherDesig ? `${v.teacherDesig}, Department of CSE` : ph("Designation, Department of CSE")}</p>
                <p class="group-cover-teacher-line">University of Asia Pacific</p>
            </div>

            <div>
                <div class="group-cover-section-label">Submitted by</div>
                <div class="group-cover-group-name"><strong>Group Name:</strong> ${v.groupName || ph("Enter group name")}</div>
                ${buildGroupMembersTableHtml(v.members, v.hasGroupPosition, false, ph)}
            </div>

            ${v.subDate ? `<div class="group-cover-date">Date of Submission: ${v.subDate}</div>` : ""}
        `;
        return;
    }

    previewSheet.className = "cover-sheet a4-page";
    previewSheet.innerHTML = `
        <div class="cover-header">
            <img src="Photo/uap-cover-logo.png" alt="University of Asia Pacific Logo" class="cover-uap-logo" onerror="this.src='Photo/uap-logo.png'">
            <h2 class="cover-dept-name">Department of CSE</h2>
        </div>

        <div class="cover-title-box">
            ${v.reportType ? `<div class="cover-report-badge">${v.reportType}</div>` : ""}
            <h2 class="cover-assignment-title">${v.title || ph("Assignment / Report Title")}</h2>
        </div>

        <div class="cover-meta-list">
            <div class="cover-meta-row"><span>Course Title</span><span>:</span><span>${v.courseTitle || ph("Select or enter course title")}</span></div>
            <div class="cover-meta-row"><span>Course Code</span><span>:</span><span>${v.courseCode || ph("Enter course code")}</span></div>
            <div class="cover-meta-row"><span>Date of Submission</span><span>:</span><span>${v.subDate || ph("Select submission date")}</span></div>
        </div>

        <div class="cover-party-box">
            <h4>Submitted To:</h4>
            <p class="cover-party-name">${v.teacherName || ph("Teacher's Name")}</p>
            <p class="cover-party-detail">${v.teacherDesig || ph("Designation")}</p>
            <p class="cover-party-detail">Department of CSE</p>
            <p class="cover-party-detail">University of Asia Pacific</p>
        </div>

        <div class="cover-party-box">
            <h4>Submitted By:</h4>
            <p class="cover-party-name">${v.studentName || ph("Student Name")}</p>
            <p class="cover-party-detail"><strong>ID: ${v.studentReg || ph("Registration ID")}</strong>${v.studentRoll ? ` | Roll: ${v.studentRoll}` : ""}</p>
            <p class="cover-party-detail">${v.semesterLine || ph("Year / Semester, Section")}</p>
            <p class="cover-party-detail">University of Asia Pacific</p>
        </div>
    `;
}

function printCoverPage() {
    updateCoverPreview();
    window.print();
}

const cachedUapLogoDataUrls = {};

async function getUapLogoDataUrl(path = "Photo/uap-cover-logo.png") {
    if (cachedUapLogoDataUrls[path] !== undefined) return cachedUapLogoDataUrls[path];
    try {
        const res = await fetch(path);
        if (!res.ok) throw new Error("Failed to load logo");
        const blob = await res.blob();
        cachedUapLogoDataUrls[path] = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result || "");
            reader.onerror = () => resolve("");
            reader.readAsDataURL(blob);
        });
        return cachedUapLogoDataUrls[path];
    } catch (e) {
        return "";
    }
}

async function downloadCoverPageWord() {
    updateCoverPreview();
    const v = getCoverFormValues();
    const logoPath = v.format === "group" ? "Photo/uap-group-logo.png" : "Photo/uap-cover-logo.png";
    const logoDataUrl = await getUapLogoDataUrl(logoPath);

    const groupCourseHeader = `${v.courseCode}${v.courseCode && v.courseTitle ? " - " : ""}${v.courseTitle}`;

    const bodyInnerHtml = v.format === "group" ? `
        ${logoDataUrl ? `<div style="margin-bottom:6pt;"><img src="${logoDataUrl}" width="420" alt="University of Asia Pacific Logo" style="height:auto;"></div>` : ""}
        <div class="group-course">${groupCourseHeader}</div>
        <hr class="group-hr">
        ${v.reportType && v.title ? `<div class="report-type-sub">${v.reportType}</div>` : ""}
        <div class="group-title">${v.title || v.rawType}</div>

        <div class="group-label">Submitted to</div>
        <div class="group-teacher">${v.teacherName}</div>
        <div class="group-teacher-detail">${v.teacherDesig ? `${v.teacherDesig}, Department of CSE` : "Department of CSE"}</div>
        <div class="group-teacher-detail" style="margin-bottom:14pt;">University of Asia Pacific</div>

        <div class="group-label">Submitted by</div>
        <div class="group-name-line"><strong>Group Name:</strong> ${v.groupName}</div>
        ${buildGroupMembersTableHtml(v.members, v.hasGroupPosition, true)}
        ${v.subDate ? `<div style="margin-top:12pt; font-weight:bold; font-size:12pt;">Date of Submission: ${v.subDate}</div>` : ""}
    ` : `
        ${logoDataUrl ? `<div style="margin-bottom:4pt;"><img src="${logoDataUrl}" width="285" alt="University of Asia Pacific Logo" style="height:auto;"></div>` : ""}
        <div class="dept-title">Department of CSE</div>

        <table class="title-box">
            <tr>
                <td>
                    ${v.reportType ? `<div class="report-type-sub">${v.reportType}</div>` : ""}
                    <div class="assignment-title">${v.title}</div>
                </td>
            </tr>
        </table>

        <table class="meta-table">
            <tr><td style="width:155pt;">Course Title</td><td style="width:12pt;">:</td><td>${v.courseTitle}</td></tr>
            <tr><td>Course Code</td><td>:</td><td>${v.courseCode}</td></tr>
            <tr><td>Date of Submission</td><td>:</td><td>${v.subDate}</td></tr>
        </table>

        <table class="party-box">
            <tr>
                <td>
                    <div class="party-heading">Submitted To:</div>
                    <div class="party-name">${v.teacherName}</div>
                    <div class="party-detail">${v.teacherDesig}</div>
                    <div class="party-detail">Department of CSE</div>
                    <div class="party-detail">University of Asia Pacific</div>
                </td>
            </tr>
        </table>

        <table class="party-box">
            <tr>
            <td class="party-detail-cell">
                <div class="party-heading">Submitted By:</div>
                <div class="party-name">${v.studentName}</div>
                <div class="party-detail"><strong>ID: ${v.studentReg}</strong>${v.studentRoll ? ` | Roll: ${v.studentRoll}` : ""}</div>
                <div class="party-detail">${v.semesterLine}</div>
                <div class="party-detail">University of Asia Pacific</div>
            </td>
        </tr>
    </table>
    `;

    const wordContent = `
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset='utf-8'>
<title>UAP CSE Cover Page</title>
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
<w:View>Print</w:View>
<w:Zoom>100</w:Zoom>
</w:WordDocument>
</xml>
<![endif]-->
<style>
@page {
    size: 21.0cm 29.7cm;
    margin: 1.5cm 1.8cm;
    mso-page-orientation: portrait;
}
body, table, td, th, div, p, span {
    font-family: 'Times New Roman', Times, serif;
}
body {
    font-size: 13pt;
    color: #000000;
    line-height: 1.3;
    text-align: center;
}
.border-frame {
    border: none;
    padding: 4pt 0;
    box-sizing: border-box;
}
.dept-title {
    font-size: 17pt;
    font-weight: bold;
    color: #000000;
    margin: 8pt 0 10pt 0;
}
table.title-box {
    width: 80%;
    margin: 0 auto 12pt auto;
    border-collapse: collapse;
}
table.title-box td {
    border: 1pt solid #000000;
    padding: 7pt 14pt;
    text-align: center;
}
.report-type-sub {
    font-size: 10.5pt;
    font-weight: bold;
    letter-spacing: 0.8pt;
    margin-bottom: 2pt;
}
.assignment-title {
    font-size: 15pt;
    font-weight: bold;
    color: #000000;
}
table.meta-table {
    width: 100%;
    border-collapse: collapse;
    margin: 6pt 0 12pt 0;
    text-align: left;
}
table.meta-table td {
    font-size: 13pt;
    font-weight: bold;
    color: #000000;
    padding: 2.5pt 2pt;
    border: none;
    vertical-align: top;
}
table.party-box {
    width: 100%;
    border-collapse: collapse;
    margin: 0 0 12pt 0;
}
table.party-box td {
    border: 1pt solid #000000;
    padding: 8pt 14pt 11pt 14pt;
    text-align: center;
}
.party-heading {
    font-size: 14pt;
    font-weight: bold;
    color: #000000;
    margin: 0 0 7pt 0;
}
.party-name {
    font-size: 14pt;
    font-weight: bold;
    color: #000000;
    margin: 0 0 2pt 0;
}
.party-detail {
    font-size: 12.5pt;
    color: #000000;
    margin: 0 0 2pt 0;
}
.group-course {
    font-size: 15pt;
    font-weight: bold;
    color: #212529;
    margin: 4pt 0 6pt 0;
}
hr.group-hr {
    border: none;
    border-top: 1pt solid #999999;
    margin: 4pt 0 14pt 0;
}
.group-title {
    font-size: 24pt;
    font-weight: bold;
    color: #2e75b5;
    margin: 4pt 0 14pt 0;
}
.group-label {
    font-size: 15pt;
    color: #000000;
    margin: 8pt 0 5pt 0;
}
.group-teacher {
    font-size: 15pt;
    font-weight: bold;
    color: #000000;
    margin: 0 0 2pt 0;
}
.group-teacher-detail {
    font-size: 13pt;
    color: #000000;
    margin: 0 0 2pt 0;
}
.group-name-line {
    text-align: left;
    font-size: 13.5pt;
    color: #000000;
    margin: 4pt 0 8pt 0;
}
table.group-table {
    width: 100%;
    border-collapse: collapse;
}
table.group-table th, table.group-table td {
    border: 1pt solid #000000;
    padding: 5pt 6pt;
    text-align: center;
    color: #000000;
}
table.group-table th {
    font-size: 13pt;
    font-weight: bold;
}
table.group-table td {
    font-size: 12pt;
}
</style>
</head>
<body>
<div class="border-frame">
    ${bodyInnerHtml}
</div>
</body>
</html>
    `;

    const ownerName = v.format === "group" ? (v.groupName || "UAP_Group") : (v.studentName || "UAP_Student");
    const fileBaseName = `${ownerName.replace(/\s+/g, '_')}_${(v.courseCode || "CSE").replace(/\s+/g, '_')}_Cover_Page.doc`;
    const blob = new Blob(['\ufeff' + wordContent], { type: 'application/msword;charset=utf-8' });
    triggerFileDownload(blob, fileBaseName);
    showToast("💾 Saved official Cover Page as Microsoft Word (.doc) file!");
}

function copyCoverPageText() {
    const v = getCoverFormValues();
    let plainText = "";

    if (v.format === "group") {
        const membersText = v.members
            .map((m, i) => v.hasGroupPosition
                ? `  ${i + 1}. ${m.name || "--"} | ${m.position || "--"} | ${m.regId || "--"}`
                : `  ${i + 1}. ${m.name || "--"} | ${m.regId || "--"}`)
            .join("\n");
        plainText = `===============================================================
                 UNIVERSITY OF ASIA PACIFIC
        ${v.courseCode}${v.courseCode && v.courseTitle ? " - " : ""}${v.courseTitle}
===============================================================

${v.reportType ? `[ ${v.reportType} ]\n` : ""}${v.title || v.rawType}
${v.subDate ? `Date of Submission: ${v.subDate}\n` : ""}
---------------------------------------------------------------
Submitted to:
  ${v.teacherName}
  ${v.teacherDesig ? `${v.teacherDesig}, ` : ""}Department of CSE
  University of Asia Pacific

---------------------------------------------------------------
Submitted by:
  Group Name: ${v.groupName}
${membersText}
===============================================================`;
    } else {
        plainText = `===============================================================
                 UNIVERSITY OF ASIA PACIFIC
                     Department of CSE
===============================================================

${v.reportType ? `[ ${v.reportType} ]\n` : ""}${v.title}

Course Title       : ${v.courseTitle}
Course Code        : ${v.courseCode}
Date of Submission : ${v.subDate}

---------------------------------------------------------------
Submitted To:
  ${v.teacherName}
  ${v.teacherDesig}
  Department of CSE
  University of Asia Pacific

---------------------------------------------------------------
Submitted By:
  ${v.studentName}
  ID: ${v.studentReg}${v.studentRoll ? ` | Roll: ${v.studentRoll}` : ""}
  ${v.semesterLine}
  University of Asia Pacific
===============================================================`;
    }

    copyTextToClipboard(plainText, "Copied standard Cover Page text template!");
}

function resetCoverPageForm() {
    document.getElementById("coverReportType").value = "";
    document.getElementById("coverAssignmentTitle").value = "";
    document.getElementById("coverCourseQuickSelect").value = "";
    document.getElementById("coverCourseCode").value = "";
    document.getElementById("coverCourseTitle").value = "";
    const teacherSelect = document.getElementById("coverTeacherQuickSelect");
    if (teacherSelect) teacherSelect.value = "";
    document.getElementById("coverTeacherName").value = "";
    document.getElementById("coverTeacherDesignation").value = "";
    document.getElementById("coverStudentName").value = "";
    document.getElementById("coverStudentReg").value = "";
    document.getElementById("coverStudentRoll").value = "";
    document.getElementById("coverStudentSection").value = "";
    document.getElementById("coverStudentSemester").value = "";
    const groupNameEl = document.getElementById("coverGroupName");
    if (groupNameEl) groupNameEl.value = "";
    const listEl = document.getElementById("coverGroupMembersList");
    if (listEl) {
        listEl.innerHTML = "";
        for (let i = 0; i < 4; i++) addCoverGroupMemberRow(true);
    }
    document.getElementById("coverSubmissionDate").value = "";

    updateCoverPreview();
    showToast("🔄 Cleared all cover page fields!");
}



// ================= 15. DEPARTMENT DETAILS & FACULTY DIRECTORY =================
let allFaculty = [];

async function initFaculty() {
    allFaculty = await DataStore.loadFaculty();

    renderFaculty(allFaculty);
    populateCoverTeacherDropdown();
    setupFacultyEventListeners();
}

function renderFaculty(facultyList) {
    const grid = document.getElementById("facultyGrid");
    const countEl = document.getElementById("facultyResultsCount");
    const noResultsMsg = document.getElementById("noFacultyResultsMsg");

    if (countEl) {
        countEl.textContent = `Showing ${facultyList.length} of ${allFaculty.length} Active Faculty Members`;
    }

    if (!grid) return;
    grid.innerHTML = "";

    if (facultyList.length === 0) {
        grid.style.display = "none";
        if (noResultsMsg) noResultsMsg.style.display = "block";
        return;
    }

    grid.style.display = "grid";
    if (noResultsMsg) noResultsMsg.style.display = "none";

    facultyList.forEach(f => {
        const card = document.createElement("div");
        card.className = "faculty-card";

        const hasPhone = f.phone && f.phone.trim() !== "" && f.phone !== "None";
        const hasEmail = f.email && f.email.trim() !== "";
        const gmailUrl = hasEmail ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(f.email)}` : "";
        const cleanPhone = hasPhone ? f.phone.replace(/[^0-9+]/g, '') : "";

        const statusClass = f.status.toLowerCase() === "active" ? "active" : "on-leave";
        const qualBadge = f.qualification ? `<span class="qual-badge">${f.qualification}</span>` : "";
        const citBadge = f.citations ? `<span class="citation-badge">📊 ${f.citations} citations</span>` : "";

        card.innerHTML = `
            <div class="faculty-img-wrapper">
                <img src="${f.photo}" alt="${f.name}" loading="lazy" onerror="this.src='Photo/default-student.svg'">
                <div class="faculty-badges-row">
                    <span class="status-badge ${statusClass}">${f.status}</span>
                    ${qualBadge}
                </div>
                ${citBadge}
            </div>
            <div class="faculty-body">
                <div class="faculty-name-title">
                    <h3>${f.name}</h3>
                    <p class="faculty-desig-text">${f.designation}</p>
                </div>
                ${f.bio ? `<p class="faculty-bio-snippet">${f.bio}</p>` : ''}
                <div class="faculty-footer-actions">
                    ${hasEmail ? `
                        <a href="${gmailUrl}" target="_blank" class="btn-fac-action btn-fac-email" title="Send email to ${f.name}">
                            ✉️ Email
                        </a>
                    ` : ''}
                    ${hasPhone ? `
                        <a href="tel:${cleanPhone}" class="btn-fac-action btn-fac-phone" title="Call ${f.name}">
                            📞 Call
                        </a>
                    ` : ''}
                    ${f.profileUrl ? `
                        <a href="${f.profileUrl}" target="_blank" class="btn-fac-action btn-fac-profile" title="View profile on cse.uap-bd.edu">
                            🌐 Profile
                        </a>
                    ` : ''}
                </div>
                <div class="admin-card-actions admin-only">
                    <button type="button" class="btn-admin-mini edit" onclick="openFacultyFormModal('${encodeURIComponent(f.id)}')" title="Edit Faculty">✏️ Edit</button>
                    <button type="button" class="btn-admin-mini del" onclick="deleteFaculty('${encodeURIComponent(f.id)}')" title="Delete Faculty">🗑️ Delete</button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function applyFacultyFilters() {
    const searchInput = document.getElementById("facultySearchInput");
    const desigFilter = document.getElementById("facultyDesignationFilter");
    const qualFilter = document.getElementById("facultyQualFilter");
    const clearBtn = document.getElementById("clearFacultySearchBtn");

    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedDesig = desigFilter ? desigFilter.value.toLowerCase() : "all";
    const selectedQual = qualFilter ? qualFilter.value.toLowerCase() : "all";

    if (clearBtn) {
        clearBtn.style.display = query.length > 0 ? "block" : "none";
    }

    const filtered = allFaculty.filter(f => {
        const nameMatch = f.name && f.name.toLowerCase().includes(query);
        const desigMatch = f.designation && f.designation.toLowerCase().includes(query);
        const qualMatch = f.qualification && f.qualification.toLowerCase().includes(query);
        const emailMatch = f.email && f.email.toLowerCase().includes(query);
        const bioMatch = f.bio && f.bio.toLowerCase().includes(query);

        const matchesQuery = query === "" || nameMatch || desigMatch || qualMatch || emailMatch || bioMatch;

        const matchesDesig = selectedDesig === "all" || (f.designation && f.designation.toLowerCase().includes(selectedDesig));
        
        let matchesQual = true;
        if (selectedQual === "phd") {
            matchesQual = f.qualification && f.qualification.toLowerCase().includes("phd");
        } else if (selectedQual === "msc") {
            matchesQual = f.qualification && (f.qualification.toLowerCase().includes("msc") || f.qualification.toLowerCase().includes("master"));
        }

        return matchesQuery && matchesDesig && matchesQual;
    });

    renderFaculty(filtered);
}

function resetFacultyFilters() {
    const searchInput = document.getElementById("facultySearchInput");
    const desigFilter = document.getElementById("facultyDesignationFilter");
    const qualFilter = document.getElementById("facultyQualFilter");
    const clearBtn = document.getElementById("clearFacultySearchBtn");

    if (searchInput) searchInput.value = "";
    if (desigFilter) desigFilter.value = "all";
    if (qualFilter) qualFilter.value = "all";
    if (clearBtn) clearBtn.style.display = "none";

    renderFaculty(allFaculty);
}

function toggleDepartmentDetails(forceOpen) {
    const container = document.getElementById("deptDetailsContainer");
    const toggleBtn = document.getElementById("deptCardToggleBtn");
    if (!container) return;

    const isCurrentlyOpen = container.style.display === "block";
    const shouldOpen = (typeof forceOpen === "boolean") ? forceOpen : !isCurrentlyOpen;

    if (shouldOpen) {
        container.style.display = "block";
        if (toggleBtn) toggleBtn.innerHTML = "▲ Hide Department Details";

        if (allFaculty.length > 0) {
            renderFaculty(allFaculty);
        }

        setTimeout(() => {
            container.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
    } else {
        container.style.display = "none";
        if (toggleBtn) toggleBtn.innerHTML = "🏛️ View Department Details (39 Teachers)";

        const card = document.getElementById("deptCard");
        if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }
}

function scrollToFacultyDirectory() {
    switchTab('department');
}

function populateCoverTeacherDropdown() {
    const select = document.getElementById("coverTeacherQuickSelect");
    if (!select || allFaculty.length === 0) return;

    select.innerHTML = '<option value="">-- Choose Course Teacher from 39 Active Faculty Members --</option>';

    allFaculty.forEach(f => {
        const opt = document.createElement("option");
        opt.value = f.id;
        opt.textContent = `${f.name} (${f.designation})`;
        select.appendChild(opt);
    });
}

function handleCoverTeacherSelect(val) {
    if (!val) return;
    const teacher = allFaculty.find(f => f.id === val);
    if (!teacher) return;

    const nameInput = document.getElementById("coverTeacherName");
    const desigInput = document.getElementById("coverTeacherDesignation");

    if (nameInput) nameInput.value = teacher.name;
    if (desigInput) desigInput.value = teacher.designation;

    updateCoverPreview();
    showToast(`👨‍🏫 Selected ${teacher.name}`);
}

function setupFacultyEventListeners() {
    const searchInput = document.getElementById("facultySearchInput");
    const desigFilter = document.getElementById("facultyDesignationFilter");
    const statusFilter = document.getElementById("facultyStatusFilter");
    const resetBtn = document.getElementById("resetFacultyFiltersBtn");
    const clearBtn = document.getElementById("clearFacultySearchBtn");

    const qualFilter = document.getElementById("facultyQualFilter");
    if (searchInput) searchInput.addEventListener("input", applyFacultyFilters);
    if (desigFilter) desigFilter.addEventListener("change", applyFacultyFilters);
    if (qualFilter) qualFilter.addEventListener("change", applyFacultyFilters);
    if (resetBtn) resetBtn.addEventListener("click", resetFacultyFilters);
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            applyFacultyFilters();
        });
    }
}


// ================= 16. ADMIN AUTH, CONTROL PANEL & CRUD =================
const DEFAULT_ADMIN_CREDS = {
    username: "admin",
    password: "1234"
};

function getAdminCreds() {
    try {
        const stored = localStorage.getItem(DataStore.KEYS.ADMIN_CREDS);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed && parsed.username && parsed.password) return parsed;
        }
    } catch (e) {}
    return DEFAULT_ADMIN_CREDS;
}

function isAdminLoggedIn() {
    return localStorage.getItem(DataStore.KEYS.ADMIN_SESSION) === "true";
}

function requireAdminAction() {
    if (isAdminLoggedIn()) return true;
    showToast("🔒 Admin login required to modify content.");
    openAdminLoginModal();
    return false;
}

function updateAdminUI() {
    const loggedIn = isAdminLoggedIn();
    document.body.classList.toggle("admin-logged-in", loggedIn);

    const footerArea = document.getElementById("footerAdminArea");
    if (footerArea) {
        if (loggedIn) {
            footerArea.innerHTML = `
                <span class="admin-footer-badge">🛡️ Admin Mode</span>
                <button type="button" class="footer-admin-link" onclick="openAdminPanelModal()">⚙️ Admin Panel</button>
                <button type="button" class="footer-admin-link" onclick="adminLogout()">🚪 Logout</button>
            `;
        } else {
            footerArea.innerHTML = `
                <button type="button" class="footer-admin-link" onclick="openAdminLoginModal()">🔒 Admin Login</button>
            `;
        }
    }
}

function openAdminLoginModal() {
    if (isAdminLoggedIn()) {
        openAdminPanelModal();
        return;
    }
    const modal = document.getElementById("adminLoginModal");
    if (!modal) return;
    const errEl = document.getElementById("adminLoginError");
    if (errEl) errEl.style.display = "none";
    const userEl = document.getElementById("adminLoginUser");
    const passEl = document.getElementById("adminLoginPass");
    if (userEl) userEl.value = "";
    if (passEl) {
        passEl.value = "";
        passEl.type = "password";
    }
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => {
        if (userEl) userEl.focus();
    }, 50);
}

function closeAdminLoginModal() {
    const modal = document.getElementById("adminLoginModal");
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "";
}

function toggleAdminPasswordVisibility() {
    const passEl = document.getElementById("adminLoginPass");
    if (!passEl) return;
    passEl.type = passEl.type === "password" ? "text" : "password";
}

function handleAdminLogin(event) {
    event.preventDefault();
    const userEl = document.getElementById("adminLoginUser");
    const passEl = document.getElementById("adminLoginPass");
    const errEl = document.getElementById("adminLoginError");

    const enteredUser = (userEl?.value || "").trim();
    const enteredPass = passEl?.value || "";
    const creds = getAdminCreds();

    if (enteredUser === creds.username && enteredPass === creds.password) {
        localStorage.setItem(DataStore.KEYS.ADMIN_SESSION, "true");
        closeAdminLoginModal();
        updateAdminUI();
        showToast("🛡️ Logged in as Admin!");
        openAdminPanelModal();
    } else {
        if (errEl) {
            errEl.textContent = "❌ Invalid username or password.";
            errEl.style.display = "block";
        }
    }
}

function adminLogout() {
    localStorage.removeItem(DataStore.KEYS.ADMIN_SESSION);
    closeAdminPanelModal();
    closeStudentFormModal();
    closeFacultyFormModal();
    updateAdminUI();
    showToast("🚪 Logged out from Admin mode.");
}

function openAdminPanelModal() {
    if (!requireAdminAction()) return;
    const modal = document.getElementById("adminPanelModal");
    if (!modal) return;
    refreshAdminPanel();
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeAdminPanelModal() {
    const modal = document.getElementById("adminPanelModal");
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "";
}

function refreshAdminPanelIfOpen() {
    const modal = document.getElementById("adminPanelModal");
    if (modal && modal.style.display === "flex") {
        refreshAdminPanel();
    }
}

function refreshAdminPanel() {
    const stuCount = document.getElementById("adminCountStudents");
    const facCount = document.getElementById("adminCountFaculty");
    const memCount = document.getElementById("adminCountMemories");
    const noticeCount = document.getElementById("adminCountNotices");
    if (stuCount) stuCount.textContent = allStudents.length;
    if (facCount) facCount.textContent = allFaculty.length;
    if (memCount) memCount.textContent = allMemories.length;
    if (noticeCount) noticeCount.textContent = allNotices.length;

    const modeEl = document.getElementById("adminStorageModeText");
    if (modeEl) {
        modeEl.textContent = DataStore.mode === "local"
            ? "Storage: Local Browser Storage (Ready for Server Sync)"
            : "Storage: Connected Server API";
    }

    renderAdminStudentList();
    renderAdminFacultyList();
    renderAdminNoticeList();
    renderAdminCrList();
    renderAdminDriveList();
    renderAdminMemoryList();
}

function switchAdminPanelTab(tab) {
    document.querySelectorAll(".admin-tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.adminTab === tab);
    });
    const map = {
        students: "adminTabStudents",
        faculty: "adminTabFaculty",
        notices: "adminTabNotices",
        crs: "adminTabCrs",
        drives: "adminTabDrives",
        memories: "adminTabMemories",
        settings: "adminTabSettings"
    };
    Object.keys(map).forEach(k => {
        const el = document.getElementById(map[k]);
        if (el) el.style.display = k === tab ? "flex" : "none";
    });
}

function renderAdminStudentList() {
    const listEl = document.getElementById("adminStudentList");
    if (!listEl) return;
    const q = (document.getElementById("adminStudentSearch")?.value || "").toLowerCase().trim();

    const filtered = allStudents.filter(s =>
        !q ||
        (s.name && s.name.toLowerCase().includes(q)) ||
        (s.roll && String(s.roll).toLowerCase().includes(q)) ||
        (s.registrationId && String(s.registrationId).toLowerCase().includes(q))
    );

    if (filtered.length === 0) {
        listEl.innerHTML = '<div class="admin-pane-note">No matching students found.</div>';
        return;
    }

    listEl.innerHTML = filtered.map(s => `
        <div class="admin-list-item">
            <div class="admin-list-left">
                <img src="${s.photo || "Photo/default-student.svg"}" alt="${escapeMemoryHtml(s.name)}" onerror="this.src='Photo/default-student.svg'">
                <div class="admin-list-info">
                    <strong>${escapeMemoryHtml(s.name)}</strong>
                    <span>Roll: ${escapeMemoryHtml(s.roll || "--")} &bull; ID: ${escapeMemoryHtml(s.registrationId || "--")} &bull; ${escapeMemoryHtml(s.hometown || "N/A")}</span>
                </div>
            </div>
            <div class="admin-list-actions">
                <button type="button" class="btn-admin-mini edit" onclick="openStudentFormModal('${s.id}')">✏️ Edit</button>
                <button type="button" class="btn-admin-mini del" onclick="deleteStudent('${s.id}')">🗑️ Delete</button>
            </div>
        </div>
    `).join("");
}

function renderAdminFacultyList() {
    const listEl = document.getElementById("adminFacultyList");
    if (!listEl) return;
    const q = (document.getElementById("adminFacultySearch")?.value || "").toLowerCase().trim();

    const filtered = allFaculty.filter(f =>
        !q ||
        (f.name && f.name.toLowerCase().includes(q)) ||
        (f.designation && f.designation.toLowerCase().includes(q))
    );

    if (filtered.length === 0) {
        listEl.innerHTML = '<div class="admin-pane-note">No matching faculty members found.</div>';
        return;
    }

    listEl.innerHTML = filtered.map(f => `
        <div class="admin-list-item">
            <div class="admin-list-left">
                <img src="${f.photo || "Photo/default-student.svg"}" alt="${escapeMemoryHtml(f.name)}" onerror="this.src='Photo/default-student.svg'">
                <div class="admin-list-info">
                    <strong>${escapeMemoryHtml(f.name)}</strong>
                    <span>${escapeMemoryHtml(f.designation || "--")} &bull; ${escapeMemoryHtml(f.status || "Active")}</span>
                </div>
            </div>
            <div class="admin-list-actions">
                <button type="button" class="btn-admin-mini edit" onclick="openFacultyFormModal('${encodeURIComponent(f.id)}')">✏️ Edit</button>
                <button type="button" class="btn-admin-mini del" onclick="deleteFaculty('${encodeURIComponent(f.id)}')">🗑️ Delete</button>
            </div>
        </div>
    `).join("");
}

function renderAdminMemoryList() {
    const listEl = document.getElementById("adminMemoryList");
    if (!listEl) return;

    const memTabBtn = document.querySelector('.admin-tab-btn[data-admin-tab="memories"]');
    const pendingCount = getPendingMemories().length;
    if (memTabBtn) {
        memTabBtn.textContent = pendingCount > 0 ? `📸 Memories (${pendingCount} Pending)` : "📸 Memories";
    }

    if (allMemories.length === 0) {
        listEl.innerHTML = '<div class="admin-pane-note">No campus memories added yet. Click "+ Add Memory" above.</div>';
        return;
    }

    const ordered = [...getPendingMemories(), ...getApprovedMemories()];
    const selectedCount = selectedMemoryIds.size;
    const bulkApproveBar = `
        <div class="admin-list-item" style="background:rgba(56,189,248,0.08); border-color:rgba(56,189,248,0.3);">
            <div class="admin-list-info">
                <strong>${pendingCount > 0 ? `⏳ ${pendingCount} Pending` : `📸 ${allMemories.length} Total`} &bull; ${selectedCount} Selected</strong>
                <span>Check photos below to bulk approve or delete</span>
            </div>
            <div class="admin-list-actions">
                <button type="button" class="btn-admin-mini edit" onclick="selectAllVisibleMemories()">☑️ All</button>
                ${selectedCount > 0 ? `<button type="button" class="btn-admin-mini edit" onclick="clearMemorySelection()">Clear</button>` : ""}
                ${pendingCount > 0 ? `<button type="button" class="btn-admin-mini edit" onclick="approveAllPendingMemories()">✅ Approve All (${pendingCount})</button>` : ""}
                <button type="button" class="btn-admin-mini del" onclick="deleteSelectedMemories()" ${selectedCount === 0 ? "disabled style='opacity:0.45;cursor:not-allowed;'" : ""}>🗑️ Delete Selected${selectedCount > 0 ? ` (${selectedCount})` : ""}</button>
            </div>
        </div>
    `;

    listEl.innerHTML = bulkApproveBar + ordered.map(m => {
        const isPending = m.status === "pending";
        const isSelected = selectedMemoryIds.has(m.id);
        const displayTitle = m.title || "Campus Photo (No Caption)";
        return `
        <div class="admin-list-item" style="${isSelected ? "border-color: rgba(239,68,68,0.55); background: rgba(239,68,68,0.07);" : ""}">
            <div class="admin-list-left">
                <input type="checkbox" ${isSelected ? "checked" : ""} onchange="toggleMemorySelection('${m.id}', event)" style="width:16px;height:16px;accent-color:#ef4444;cursor:pointer;" title="Select photo">
                <img src="${m.photo || "Photo/background 1.png"}" alt="${escapeMemoryHtml(displayTitle)}" onerror="this.src='Photo/background 1.png'" style="cursor:pointer;" onclick="openMemoryFullscreenModal('${m.id}')">
                <div class="admin-list-info">
                    <strong>${escapeMemoryHtml(displayTitle)} ${isPending ? '<span class="memory-pending-badge">⏳ Pending Review</span>' : '<span class="cr-badge-pill">✅ Approved</span>'}</strong>
                    <span>${escapeMemoryHtml(m.date || "Campus Memory")}${m.submittedBy ? ` &bull; By ${escapeMemoryHtml(m.submittedBy)}` : ""}</span>
                </div>
            </div>
            <div class="admin-list-actions">
                ${isPending ? `<button type="button" class="btn-admin-mini edit" onclick="approveMemory('${m.id}')">✅ Approve</button>` : ""}
                <button type="button" class="btn-admin-mini edit" onclick="closeAdminPanelModal(); openEditMemoryModal('${m.id}')">✏️ Edit</button>
                <button type="button" class="btn-admin-mini del" onclick="deleteMemory('${m.id}')">${isPending ? "❌ Reject" : "🗑️ Delete"}</button>
            </div>
        </div>
        `;
    }).join("");
}

function handleEntityPhotoUpload(event, targetInputId) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) {
        showToast("⚠️ Please choose a valid image file.");
        return;
    }
    if (file.size > 8 * 1024 * 1024) {
        showToast("⚠️ Image size is too large (Max: 8MB)");
        return;
    }
    const reader = new FileReader();
    reader.onload = async (e) => {
        const compressed = await resizeImageBeforeSave(e.target.result, 600, 600, 0.8);
        const target = document.getElementById(targetInputId);
        if (target) target.value = compressed;
        if (targetInputId === "crInputPhotoUrl") {
            updateCrPreviewAvatar(compressed, "Uploaded custom CR photo");
        }
        showToast("📸 Image ready!");
    };
    reader.readAsDataURL(file);
}

// --- Student CRUD ---
function openStudentFormModal(id = "") {
    if (!requireAdminAction()) return;
    const modal = document.getElementById("studentFormModal");
    if (!modal) return;

    const student = id ? allStudents.find(s => String(s.id) === String(id)) : null;
    document.getElementById("stuEditId").value = student ? String(student.id) : "";
    document.getElementById("studentFormTitle").textContent = student ? "Edit Student" : "Add New Student";
    document.getElementById("stuInputName").value = student?.name || "";
    document.getElementById("stuInputNickname").value = student?.nickname || "";
    document.getElementById("stuInputReg").value = student?.registrationId || "";
    document.getElementById("stuInputRoll").value = student?.roll || "";
    document.getElementById("stuInputBlood").value = student?.bloodGroup || "";
    document.getElementById("stuInputEmail").value = student?.email || "";
    document.getElementById("stuInputHometown").value = student?.hometown || "";
    document.getElementById("stuInputMobile").value = student?.mobile || "";
    document.getElementById("stuInputEmergency").value = student?.emergencyContact || "";
    document.getElementById("stuInputPhotoUrl").value = student?.photo || "";
    document.getElementById("stuInputPhotoFile").value = "";
    document.getElementById("stuInputBio").value = student?.bio || "";

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeStudentFormModal() {
    const modal = document.getElementById("studentFormModal");
    if (modal) modal.style.display = "none";
    const panel = document.getElementById("adminPanelModal");
    if (!panel || panel.style.display !== "flex") {
        document.body.style.overflow = "";
    }
}

function syncStudentViews() {
    populateHometownOptions();
    applyFilters();
    renderAnalytics();
    updateSliderUI();
    refreshAdminPanelIfOpen();
}

function handleStudentFormSubmit(event) {
    event.preventDefault();
    if (!requireAdminAction()) return;

    const editId = document.getElementById("stuEditId").value.trim();
    const name = document.getElementById("stuInputName").value.trim();
    const reg = document.getElementById("stuInputReg").value.trim();
    if (!name || !reg) {
        showToast("⚠️ Name and Registration ID are required.");
        return;
    }

    const roll = document.getElementById("stuInputRoll").value.trim();
    const payload = {
        id: editId ? (isNaN(Number(editId)) ? editId : Number(editId)) : Date.now(),
        name,
        nickname: document.getElementById("stuInputNickname").value.trim(),
        roll,
        registrationId: reg,
        email: document.getElementById("stuInputEmail").value.trim(),
        mobile: document.getElementById("stuInputMobile").value.trim(),
        emergencyContact: document.getElementById("stuInputEmergency").value.trim(),
        hometown: document.getElementById("stuInputHometown").value.trim(),
        bloodGroup: document.getElementById("stuInputBlood").value.trim(),
        photo: document.getElementById("stuInputPhotoUrl").value.trim() || "Photo/default-student.svg",
        bio: document.getElementById("stuInputBio").value.trim() || `CSE Batch 54, Section B${roll ? ` • Roll ${roll}` : ""}`
    };

    const previous = JSON.stringify(allStudents);
    if (editId) {
        const idx = allStudents.findIndex(s => String(s.id) === String(editId));
        if (idx !== -1) allStudents[idx] = payload;
    } else {
        allStudents.unshift(payload);
    }

    if (!DataStore.saveStudents(allStudents)) {
        allStudents = JSON.parse(previous);
        showToast("⚠️ Storage full! Use a photo path/URL instead of large upload.");
        return;
    }

    syncStudentViews();
    closeStudentFormModal();
    showToast(editId ? "✅ Student updated!" : "🎉 New student added!");
}

function deleteStudent(id) {
    if (!requireAdminAction()) return;
    const student = allStudents.find(s => String(s.id) === String(id));
    if (!student) return;

    requestTypedDelete(`"${student.name}"`, () => {
        allStudents = allStudents.filter(s => String(s.id) !== String(id));
        DataStore.saveStudents(allStudents);
        syncStudentViews();
        showToast("🗑️ Student removed!");
    });
}

// --- Faculty CRUD ---
function openFacultyFormModal(encodedId = "") {
    if (!requireAdminAction()) return;
    const modal = document.getElementById("facultyFormModal");
    if (!modal) return;

    const id = encodedId ? decodeURIComponent(encodedId) : "";
    const faculty = id ? allFaculty.find(f => String(f.id) === String(id)) : null;

    document.getElementById("facEditId").value = faculty ? String(faculty.id) : "";
    document.getElementById("facultyFormTitle").textContent = faculty ? "Edit Faculty Member" : "Add Faculty Member";
    document.getElementById("facInputName").value = faculty?.name || "";
    document.getElementById("facInputDesig").value = faculty?.designation || "";
    document.getElementById("facInputQual").value = faculty?.qualification || "";
    document.getElementById("facInputStatus").value = faculty?.status || "Active";
    document.getElementById("facInputEmail").value = faculty?.email || "";
    document.getElementById("facInputPhone").value = faculty?.phone || "";
    document.getElementById("facInputPhotoUrl").value = faculty?.photo || "";
    document.getElementById("facInputPhotoFile").value = "";
    document.getElementById("facInputProfileUrl").value = faculty?.profileUrl || "";
    document.getElementById("facInputBio").value = faculty?.bio || "";

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeFacultyFormModal() {
    const modal = document.getElementById("facultyFormModal");
    if (modal) modal.style.display = "none";
    const panel = document.getElementById("adminPanelModal");
    if (!panel || panel.style.display !== "flex") {
        document.body.style.overflow = "";
    }
}

function syncFacultyViews() {
    applyFacultyFilters();
    populateCoverTeacherDropdown();
    refreshAdminPanelIfOpen();
}

function handleFacultyFormSubmit(event) {
    event.preventDefault();
    if (!requireAdminAction()) return;

    const editId = document.getElementById("facEditId").value.trim();
    const name = document.getElementById("facInputName").value.trim();
    const designation = document.getElementById("facInputDesig").value.trim();
    if (!name || !designation) {
        showToast("⚠️ Faculty Name and Designation are required.");
        return;
    }

    const existing = editId ? allFaculty.find(f => String(f.id) === String(editId)) : null;
    const payload = {
        id: editId || `fac-${Date.now()}`,
        name,
        designation,
        qualification: document.getElementById("facInputQual").value.trim(),
        status: document.getElementById("facInputStatus").value || "Active",
        email: document.getElementById("facInputEmail").value.trim(),
        phone: document.getElementById("facInputPhone").value.trim(),
        photo: document.getElementById("facInputPhotoUrl").value.trim() || "Photo/default-student.svg",
        citations: existing?.citations || "",
        bio: document.getElementById("facInputBio").value.trim(),
        isHead: existing?.isHead || false,
        profileUrl: document.getElementById("facInputProfileUrl").value.trim()
    };

    const previous = JSON.stringify(allFaculty);
    if (editId) {
        const idx = allFaculty.findIndex(f => String(f.id) === String(editId));
        if (idx !== -1) allFaculty[idx] = payload;
    } else {
        allFaculty.unshift(payload);
    }

    if (!DataStore.saveFaculty(allFaculty)) {
        allFaculty = JSON.parse(previous);
        showToast("⚠️ Storage full! Use a photo URL instead of large upload.");
        return;
    }

    syncFacultyViews();
    closeFacultyFormModal();
    showToast(editId ? "✅ Faculty updated!" : "🎉 New faculty member added!");
}

function deleteFaculty(encodedId) {
    if (!requireAdminAction()) return;
    const id = decodeURIComponent(encodedId);
    const faculty = allFaculty.find(f => String(f.id) === String(id));
    if (!faculty) return;

    requestTypedDelete(`"${faculty.name}"`, () => {
        allFaculty = allFaculty.filter(f => String(f.id) !== String(id));
        DataStore.saveFaculty(allFaculty);
        syncFacultyViews();
        showToast("🗑️ Faculty member removed!");
    });
}

// --- Typed Delete Confirmation Modal ---
let pendingDeleteCallback = null;

function requestTypedDelete(targetLabel, onConfirm) {
    const modal = document.getElementById("deleteConfirmModal");
    const targetText = document.getElementById("deleteConfirmTargetText");
    const inputEl = document.getElementById("deleteConfirmInput");
    const submitBtn = document.getElementById("deleteConfirmSubmitBtn");
    if (!modal || !inputEl || !submitBtn) return;

    pendingDeleteCallback = onConfirm;
    if (targetText) {
        targetText.textContent = `You are about to permanently delete ${targetLabel}.`;
    }
    inputEl.value = "";
    submitBtn.disabled = true;

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => inputEl.focus(), 50);
}

function handleDeleteConfirmInput() {
    const inputEl = document.getElementById("deleteConfirmInput");
    const submitBtn = document.getElementById("deleteConfirmSubmitBtn");
    if (!inputEl || !submitBtn) return;
    submitBtn.disabled = inputEl.value.trim().toLowerCase() !== "delete";
}

function handleDeleteConfirmSubmit(event) {
    event.preventDefault();
    const inputEl = document.getElementById("deleteConfirmInput");
    if (!inputEl || inputEl.value.trim().toLowerCase() !== "delete") {
        showToast('⚠️ Please type "delete" to confirm.');
        return;
    }
    const callback = pendingDeleteCallback;
    closeDeleteConfirmModal();
    if (typeof callback === "function") {
        callback();
    }
}

function closeDeleteConfirmModal() {
    pendingDeleteCallback = null;
    const modal = document.getElementById("deleteConfirmModal");
    if (modal) modal.style.display = "none";

    const panel = document.getElementById("adminPanelModal");
    const viewer = document.getElementById("memoryViewerModal");
    const keepHidden =
        (panel && panel.style.display === "flex") ||
        (viewer && viewer.style.display === "flex");
    if (!keepHidden) {
        document.body.style.overflow = "";
    }
}

// --- Class Representatives (CR) Management ---
const DEFAULT_CR_FALLBACKS = [
    {
        id: "cr-23201083",
        name: "Iffat Mubtahijah Anisha",
        role: "CR",
        registrationId: "23201083",
        roll: "83",
        email: "23201083@uap-bd.edu",
        mobile: "01939872464",
        hometown: "Joypurhat",
        bloodGroup: "B+",
        photo: "Photo/24.png"
    },
    {
        id: "cr-23201110",
        name: "Mijanur Rahman",
        role: "CR",
        registrationId: "23201110",
        roll: "110",
        email: "23201110@uap-bd.edu",
        mobile: "01635070125",
        hometown: "Noakhali",
        bloodGroup: "O+",
        photo: "Photo/44.png"
    }
];

let allCRs = [];

function buildDefaultCRs() {
    return DEFAULT_CR_FALLBACKS.map(def => {
        const matched = allStudents.find(s => String(s.registrationId) === String(def.registrationId));
        return matched ? {
            id: def.id,
            name: matched.name || def.name,
            role: def.role,
            registrationId: matched.registrationId || def.registrationId,
            roll: matched.roll || def.roll,
            email: matched.email || def.email,
            mobile: matched.mobile || def.mobile,
            hometown: matched.hometown || def.hometown,
            bloodGroup: matched.bloodGroup || def.bloodGroup,
            photo: matched.photo || def.photo
        } : { ...def };
    });
}

function initCRs() {
    allCRs = DataStore.loadCRs(buildDefaultCRs());
    renderCRs();
}

function renderCRs() {
    const container = document.getElementById("crListContainer");
    if (!container) return;

    if (allCRs.length === 0) {
        container.innerHTML = '<div class="admin-pane-note">No Class Representatives set.</div>';
        return;
    }

    container.innerHTML = allCRs.map(cr => {
        const hasPhone = cr.mobile && cr.mobile.trim() !== "";
        const hasEmail = cr.email && cr.email.trim() !== "";
        const cleanMobile = hasPhone ? cr.mobile.replace(/[^0-9+]/g, "") : "";
        const waNumber = hasPhone ? (cleanMobile.startsWith("+") ? cleanMobile : "88" + cleanMobile.replace(/^0+/, "")) : "";
        const gmailUrl = hasEmail ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cr.email)}` : "";

        return `
        <div class="cr-member-card">
            <div class="cr-member-top" onclick="openCrStudentProfile('${encodeURIComponent(cr.registrationId || "")}')" title="View full profile">
                <img src="${cr.photo || "Photo/default-student.svg"}" alt="${escapeMemoryHtml(cr.name)}" class="cr-avatar" onerror="this.src='Photo/default-student.svg'">
                <div class="cr-meta-wrap">
                    <div class="cr-name-row">
                        <strong>${escapeMemoryHtml(cr.name)}</strong>
                        ${cr.role ? `<span class="cr-role-pill">${escapeMemoryHtml(cr.role)}</span>` : ""}
                    </div>
                    <div class="cr-details-line">
                        ID: <strong>${escapeMemoryHtml(cr.registrationId || "--")}</strong>
                        ${cr.roll ? ` &bull; Roll: <strong>${escapeMemoryHtml(cr.roll)}</strong>` : ""}
                        ${cr.bloodGroup ? ` &bull; 🩸 ${escapeMemoryHtml(cr.bloodGroup)}` : ""}
                    </div>
                    <div class="cr-details-line">
                        ${cr.hometown ? `📍 ${escapeMemoryHtml(cr.hometown)}` : ""}
                        ${cr.mobile ? ` &bull; 📱 ${escapeMemoryHtml(cr.mobile)}` : ""}
                    </div>
                </div>
            </div>
            <div class="cr-actions-row">
                ${hasPhone ? `
                    <a href="tel:${cleanMobile}" class="card-btn call" title="Call ${escapeMemoryHtml(cr.name)}">📞 Call</a>
                    <a href="https://wa.me/${waNumber}" target="_blank" class="card-btn whatsapp" title="WhatsApp">💬 WhatsApp</a>
                ` : ""}
                ${hasEmail ? `
                    <a href="${gmailUrl}" target="_blank" class="card-btn email" title="Email ${escapeMemoryHtml(cr.email)}">✉️ Mail</a>
                ` : ""}
            </div>
            <div class="admin-card-actions admin-only">
                <button type="button" class="btn-admin-mini edit" onclick="openCrFormModal('${encodeURIComponent(cr.id)}')">✏️ Edit CR</button>
                <button type="button" class="btn-admin-mini del" onclick="deleteCR('${encodeURIComponent(cr.id)}')">🗑️ Delete</button>
            </div>
        </div>
        `;
    }).join("");
}

function openCrStudentProfile(encodedRegId) {
    const regId = decodeURIComponent(encodedRegId || "");
    if (!regId) return;
    const student = allStudents.find(s => String(s.registrationId) === String(regId));
    if (student) openStudentModal(student);
}

function renderAdminCrList() {
    const listEl = document.getElementById("adminCrList");
    if (!listEl) return;
    if (allCRs.length === 0) {
        listEl.innerHTML = '<div class="admin-pane-note">No Class Representatives added yet. Click "+ Add CR" above.</div>';
        return;
    }
    listEl.innerHTML = allCRs.map(cr => `
        <div class="admin-list-item">
            <div class="admin-list-left">
                <img src="${cr.photo || "Photo/default-student.svg"}" alt="${escapeMemoryHtml(cr.name)}" onerror="this.src='Photo/default-student.svg'">
                <div class="admin-list-info">
                    <strong>${escapeMemoryHtml(cr.name)} ${cr.role ? `(${escapeMemoryHtml(cr.role)})` : ""}</strong>
                    <span>ID: ${escapeMemoryHtml(cr.registrationId || "--")} &bull; Roll: ${escapeMemoryHtml(cr.roll || "--")} &bull; ${escapeMemoryHtml(cr.mobile || "No phone")}</span>
                </div>
            </div>
            <div class="admin-list-actions">
                <button type="button" class="btn-admin-mini edit" onclick="openCrFormModal('${encodeURIComponent(cr.id)}')">✏️ Edit</button>
                <button type="button" class="btn-admin-mini del" onclick="deleteCR('${encodeURIComponent(cr.id)}')">🗑️ Delete</button>
            </div>
        </div>
    `).join("");
}

function populateCrStudentDropdown() {
    const select = document.getElementById("crStudentSelect");
    const datalist = document.getElementById("crRegIdList");
    if (!select) return;
    select.innerHTML = '<option value="">-- Choose Registration ID --</option>';
    if (datalist) datalist.innerHTML = "";

    const sorted = [...allStudents].sort((a, b) =>
        String(a.registrationId || "").localeCompare(String(b.registrationId || ""))
    );
    sorted.forEach(s => {
        if (!s.registrationId) return;
        const opt = document.createElement("option");
        opt.value = String(s.registrationId);
        opt.textContent = `${s.registrationId} — ${s.name} (Roll ${s.roll || "--"})`;
        select.appendChild(opt);

        if (datalist) {
            const dlOpt = document.createElement("option");
            dlOpt.value = String(s.registrationId);
            dlOpt.label = `${s.name} (Roll ${s.roll || "--"})`;
            datalist.appendChild(dlOpt);
        }
    });
}

function fillCrFieldsFromStudent(s) {
    if (!s) return;
    document.getElementById("crInputName").value = s.name || "";
    document.getElementById("crInputReg").value = s.registrationId || "";
    document.getElementById("crInputRoll").value = s.roll || "";
    document.getElementById("crInputBlood").value = s.bloodGroup || "";
    document.getElementById("crInputMobile").value = s.mobile || "";
    document.getElementById("crInputEmail").value = s.email || "";
    document.getElementById("crInputHometown").value = s.hometown || "";
    document.getElementById("crInputPhotoUrl").value = s.photo || "";
    updateCrPreviewAvatar(s.photo || "", `✅ Auto-filled: ${s.name} (${s.registrationId})`);
}

function updateCrPreviewAvatar(photoUrl, statusText) {
    const wrap = document.getElementById("crMatchedPreview");
    const img = document.getElementById("crPreviewAvatar");
    const txt = document.getElementById("crMatchStatusText");
    if (!wrap || !img || !txt) return;

    if (photoUrl || statusText) {
        img.src = photoUrl || "Photo/default-student.svg";
        if (statusText) txt.textContent = statusText;
        wrap.style.display = "flex";
    } else {
        wrap.style.display = "none";
    }
}

function handleCrStudentSelect(regId) {
    if (!regId) {
        updateCrPreviewAvatar("", "");
        return;
    }
    const s = allStudents.find(st => String(st.registrationId) === String(regId));
    if (s) {
        fillCrFieldsFromStudent(s);
    }
}

function handleCrRegInput(regValue) {
    const cleanReg = (regValue || "").trim();
    const select = document.getElementById("crStudentSelect");
    const s = allStudents.find(st => String(st.registrationId) === cleanReg);
    if (s) {
        if (select) select.value = String(s.registrationId);
        fillCrFieldsFromStudent(s);
    } else {
        if (select) select.value = "";
        const currentPhoto = document.getElementById("crInputPhotoUrl")?.value || "";
        updateCrPreviewAvatar(currentPhoto, currentPhoto ? "Custom CR photo" : "");
    }
}

function openCrFormModal(encodedId = "") {
    if (!requireAdminAction()) return;
    const modal = document.getElementById("crFormModal");
    if (!modal) return;

    populateCrStudentDropdown();
    const id = encodedId ? decodeURIComponent(encodedId) : "";
    const cr = id ? allCRs.find(c => String(c.id) === String(id)) : null;

    document.getElementById("crEditId").value = cr ? String(cr.id) : "";
    document.getElementById("crFormTitle").textContent = cr ? "Update Class Representative (CR)" : "Add Class Representative (CR)";
    const matchedStudent = cr ? allStudents.find(s => String(s.registrationId) === String(cr.registrationId)) : null;
    document.getElementById("crStudentSelect").value = matchedStudent ? String(matchedStudent.registrationId) : "";
    document.getElementById("crInputName").value = cr?.name || "";
    document.getElementById("crInputRole").value = cr?.role || "CR";
    document.getElementById("crInputReg").value = cr?.registrationId || "";
    document.getElementById("crInputRoll").value = cr?.roll || "";
    document.getElementById("crInputBlood").value = cr?.bloodGroup || "";
    document.getElementById("crInputMobile").value = cr?.mobile || "";
    document.getElementById("crInputEmail").value = cr?.email || "";
    document.getElementById("crInputHometown").value = cr?.hometown || "";
    document.getElementById("crInputPhotoUrl").value = cr?.photo || "";
    document.getElementById("crInputPhotoFile").value = "";
    updateCrPreviewAvatar(cr?.photo || "", cr ? `Editing CR: ${cr.name}` : "");

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeCrFormModal() {
    const modal = document.getElementById("crFormModal");
    if (modal) modal.style.display = "none";
    const panel = document.getElementById("adminPanelModal");
    if (!panel || panel.style.display !== "flex") {
        document.body.style.overflow = "";
    }
}

function handleCrFormSubmit(event) {
    event.preventDefault();
    if (!requireAdminAction()) return;

    const editId = document.getElementById("crEditId").value.trim();
    const name = document.getElementById("crInputName").value.trim();
    const registrationId = document.getElementById("crInputReg").value.trim();
    if (!name || !registrationId) {
        showToast("⚠️ CR Name and Registration ID are required.");
        return;
    }

    const payload = {
        id: editId || `cr-${Date.now()}`,
        name,
        role: document.getElementById("crInputRole").value.trim() || "CR",
        registrationId,
        roll: document.getElementById("crInputRoll").value.trim(),
        bloodGroup: document.getElementById("crInputBlood").value.trim(),
        mobile: document.getElementById("crInputMobile").value.trim(),
        email: document.getElementById("crInputEmail").value.trim(),
        hometown: document.getElementById("crInputHometown").value.trim(),
        photo: document.getElementById("crInputPhotoUrl").value.trim() || "Photo/default-student.svg"
    };

    const previous = JSON.stringify(allCRs);
    if (editId) {
        const idx = allCRs.findIndex(c => String(c.id) === String(editId));
        if (idx !== -1) allCRs[idx] = payload;
    } else {
        allCRs.push(payload);
    }

    if (!DataStore.saveCRs(allCRs)) {
        allCRs = JSON.parse(previous);
        showToast("⚠️ Storage full! Use a photo path/URL instead of large upload.");
        return;
    }

    renderCRs();
    renderAdminCrList();
    closeCrFormModal();
    showToast(editId ? "✅ CR information updated!" : "🎉 New CR added!");
}

function deleteCR(encodedId) {
    if (!requireAdminAction()) return;
    const id = decodeURIComponent(encodedId);
    const cr = allCRs.find(c => String(c.id) === String(id));
    if (!cr) return;

    requestTypedDelete(`CR "${cr.name}"`, () => {
        allCRs = allCRs.filter(c => String(c.id) !== String(id));
        DataStore.saveCRs(allCRs);
        renderCRs();
        renderAdminCrList();
        showToast("🗑️ CR removed!");
    });
}

// --- Course Resources & Drive Links Management ---
let allDriveLinks = [];

function normalizeSafeDriveUrl(rawUrl) {
    const trimmed = (rawUrl || "").trim();
    if (!trimmed) return "";
    if (/^javascript:/i.test(trimmed)) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
}

function initDrives() {
    allDriveLinks = DataStore.loadDrives();
    renderDrives();
}

function renderDrives() {
    const container = document.getElementById("driveLinksContainer");
    if (!container) return;

    if (allDriveLinks.length === 0) {
        container.innerHTML = '<div class="admin-pane-note">No Drive links added yet.</div>';
        return;
    }

    container.innerHTML = allDriveLinks.map(d => {
        const safeUrl = normalizeSafeDriveUrl(d.url);
        return `
        <div class="drive-link-item">
            <div class="drive-badges-row">
                <span class="drive-batch-badge">🎓 ${escapeMemoryHtml(d.batchName)}</span>
                <span class="drive-sem-badge">📅 ${escapeMemoryHtml(d.semester)}</span>
            </div>
            ${d.note ? `<p class="drive-note-text">${escapeMemoryHtml(d.note)}</p>` : ""}
            <a href="${escapeMemoryHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm drive-open-btn">
                📂 Open Google Drive
            </a>
            <div class="admin-card-actions admin-only">
                <button type="button" class="btn-admin-mini edit" onclick="openDriveFormModal('${encodeURIComponent(d.id)}')">✏️ Edit</button>
                <button type="button" class="btn-admin-mini del" onclick="deleteDriveLink('${encodeURIComponent(d.id)}')">🗑️ Delete</button>
            </div>
        </div>
        `;
    }).join("");
}

function renderAdminDriveList() {
    const listEl = document.getElementById("adminDriveList");
    if (!listEl) return;
    if (allDriveLinks.length === 0) {
        listEl.innerHTML = '<div class="admin-pane-note">No Drive links added yet. Click "+ Add Drive Link" above.</div>';
        return;
    }
    listEl.innerHTML = allDriveLinks.map(d => `
        <div class="admin-list-item">
            <div class="admin-list-left">
                <div class="admin-list-info">
                    <strong>${escapeMemoryHtml(d.batchName)} &bull; ${escapeMemoryHtml(d.semester)}</strong>
                    <span>${escapeMemoryHtml(d.note || d.url)}</span>
                </div>
            </div>
            <div class="admin-list-actions">
                <button type="button" class="btn-admin-mini edit" onclick="openDriveFormModal('${encodeURIComponent(d.id)}')">✏️ Edit</button>
                <button type="button" class="btn-admin-mini del" onclick="deleteDriveLink('${encodeURIComponent(d.id)}')">🗑️ Delete</button>
            </div>
        </div>
    `).join("");
}

function openDriveFormModal(encodedId = "") {
    if (!requireAdminAction()) return;
    const modal = document.getElementById("driveFormModal");
    if (!modal) return;

    const id = encodedId ? decodeURIComponent(encodedId) : "";
    const drive = id ? allDriveLinks.find(d => String(d.id) === String(id)) : null;

    document.getElementById("driveEditId").value = drive ? String(drive.id) : "";
    document.getElementById("driveFormTitle").textContent = drive ? "Edit Course Drive Link" : "Add Course Drive Link";
    document.getElementById("driveInputBatch").value = drive?.batchName || "";
    document.getElementById("driveInputSemester").value = drive?.semester || "";
    document.getElementById("driveInputUrl").value = drive?.url || "";
    document.getElementById("driveInputNote").value = drive?.note || "";

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => {
        document.getElementById("driveInputBatch")?.focus();
    }, 50);
}

function closeDriveFormModal() {
    const modal = document.getElementById("driveFormModal");
    if (modal) modal.style.display = "none";
    const panel = document.getElementById("adminPanelModal");
    if (!panel || panel.style.display !== "flex") {
        document.body.style.overflow = "";
    }
}

function handleDriveFormSubmit(event) {
    event.preventDefault();
    if (!requireAdminAction()) return;

    const editId = document.getElementById("driveEditId").value.trim();
    const batchName = document.getElementById("driveInputBatch").value.trim();
    const semester = document.getElementById("driveInputSemester").value.trim();
    const url = normalizeSafeDriveUrl(document.getElementById("driveInputUrl").value);
    const note = document.getElementById("driveInputNote").value.trim();

    if (!batchName || !semester || !url) {
        showToast("⚠️ Please enter Batch Name, Semester, and a valid Drive link.");
        return;
    }

    const payload = {
        id: editId || `drv-${Date.now()}`,
        batchName,
        semester,
        url,
        note
    };

    const previous = JSON.stringify(allDriveLinks);
    if (editId) {
        const idx = allDriveLinks.findIndex(d => String(d.id) === String(editId));
        if (idx !== -1) allDriveLinks[idx] = payload;
    } else {
        allDriveLinks.unshift(payload);
    }

    if (!DataStore.saveDrives(allDriveLinks)) {
        allDriveLinks = JSON.parse(previous);
        showToast("⚠️ Could not save Drive link locally.");
        return;
    }

    renderDrives();
    renderAdminDriveList();
    closeDriveFormModal();
    showToast(editId ? "✅ Drive link updated!" : "🎉 Drive link added!");
}

function deleteDriveLink(encodedId) {
    if (!requireAdminAction()) return;
    const id = decodeURIComponent(encodedId);
    const drive = allDriveLinks.find(d => String(d.id) === String(id));
    if (!drive) return;

    requestTypedDelete(`Drive link "${drive.batchName} (${drive.semester})"`, () => {
        allDriveLinks = allDriveLinks.filter(d => String(d.id) !== String(id));
        DataStore.saveDrives(allDriveLinks);
        renderDrives();
        renderAdminDriveList();
        showToast("🗑️ Drive link removed!");
    });
}

// --- Notice & Update Board Management ---
const DEFAULT_NOTICE_CATEGORIES = ["Urgent", "Exam / Quiz", "Assignment / Lab", "Class Update", "Event", "General"];

const DEFAULT_NOTICE_BOARD_SETTINGS = {
    tabLabel: "Notice & Update",
    boardTitle: "Notice & Update Board",
    boardSubtitle: "Important announcements, exam schedules, assignment deadlines, and class updates for Batch 54, Section B",
    bannerText: "",
    emptyTitle: "No notices published yet",
    emptyDesc: "Announcements and updates posted by the admin will appear here.",
    sortOrder: "asc",
    categories: [...DEFAULT_NOTICE_CATEGORIES],
    categoryIcons: {}
};

const NOTICE_THEME_COLORS = ["cyan", "red", "purple", "green", "pink", "gold"];

let allNotices = [];
let noticeSettings = { ...DEFAULT_NOTICE_BOARD_SETTINGS };
let activeNoticeCategory = "all";
let activeNoticeSortOrder = "asc";
let currentNoticePhotoData = "";

function getNoticeCategoriesList() {
    if (Array.isArray(noticeSettings?.categories)) {
        return noticeSettings.categories;
    }
    return [...DEFAULT_NOTICE_CATEGORIES];
}

function getNoticeCategoryStyle(category) {
    const customIcon = noticeSettings?.categoryIcons?.[category];
    const map = {
        "Urgent": { cls: "cat-urgent", icon: "🚨" },
        "Exam / Quiz": { cls: "cat-exam", icon: "📝" },
        "Assignment / Lab": { cls: "cat-assignment", icon: "💻" },
        "Class Update": { cls: "cat-update", icon: "📢" },
        "Event": { cls: "cat-event", icon: "🎉" },
        "Routine": { cls: "cat-teal", icon: "🗓️" },
        "Result": { cls: "cat-indigo", icon: "📊" },
        "General": { cls: "cat-general", icon: "📌" }
    };
    let base = map[category];
    if (!base) {
        const customClasses = ["cat-indigo", "cat-teal", "cat-orange", "cat-exam", "cat-pink", "cat-assignment", "cat-update", "cat-general"];
        const text = String(category || "Custom");
        let hash = 0;
        for (let i = 0; i < text.length; i++) {
            hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
        }
        base = { cls: customClasses[hash % customClasses.length], icon: "📢" };
    }
    return customIcon ? { cls: base.cls, icon: customIcon } : base;
}

function syncNoticeCategoryDropdown() {
    const sel = document.getElementById("noticeInputCategory");
    if (!sel) return;
    const prevValue = sel.value;
    const cats = getNoticeCategoriesList();
    sel.innerHTML = [
        ...cats.map(cat => {
            const style = getNoticeCategoryStyle(cat);
            return `<option value="${escapeMemoryHtml(cat)}">${style.icon} ${escapeMemoryHtml(cat)}</option>`;
        }),
        '<option value="__custom__">✏️ Custom Category...</option>'
    ].join("");
    if (prevValue && (prevValue === "__custom__" || cats.includes(prevValue))) {
        sel.value = prevValue;
    }
}

function formatNoticeDisplayDate(dateStr) {
    if (!dateStr) return "";
    const parsed = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return dateStr;
    return parsed.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function getNoticeDateTimestamp(dateStr) {
    const raw = (dateStr || "").trim();
    if (!raw) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
        const ts = Date.parse(`${raw}T00:00:00`);
        return Number.isNaN(ts) ? null : ts;
    }
    const ts = Date.parse(raw);
    return Number.isNaN(ts) ? null : ts;
}

function getNoticeTimeMinutes(timeNote) {
    const raw = (timeNote || "").trim();
    if (!raw) return null;
    const match = raw.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
    if (!match) return null;
    let hours = Number(match[1]);
    const mins = Number(match[2] || 0);
    const mer = (match[3] || "").toLowerCase();
    if (mer === "pm" && hours < 12) hours += 12;
    if (mer === "am" && hours === 12) hours = 0;
    if (hours > 23 || mins > 59) return null;
    return hours * 60 + mins;
}

function sortNoticesList(list, sortOrder = activeNoticeSortOrder) {
    const dir = sortOrder === "desc" ? -1 : 1;
    return [...list].sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;

        const tsA = getNoticeDateTimestamp(a.date);
        const tsB = getNoticeDateTimestamp(b.date);
        if (tsA !== null && tsB !== null && tsA !== tsB) {
            return (tsA - tsB) * dir;
        }
        if (tsA !== null && tsB === null) return -1;
        if (tsA === null && tsB !== null) return 1;

        const timeA = getNoticeTimeMinutes(a.timeNote);
        const timeB = getNoticeTimeMinutes(b.timeNote);
        if (timeA !== null && timeB !== null && timeA !== timeB) {
            return (timeA - timeB) * dir;
        }

        return (Number(a.createdAt || 0) - Number(b.createdAt || 0)) * dir;
    });
}

function setNoticeSortOrder(order) {
    activeNoticeSortOrder = order === "desc" ? "desc" : "asc";
    const selectEl = document.getElementById("noticeSortSelect");
    if (selectEl && selectEl.value !== activeNoticeSortOrder) {
        selectEl.value = activeNoticeSortOrder;
    }
    renderNotices();
}

function applyNoticeBoardSettings() {
    const cfg = noticeSettings || DEFAULT_NOTICE_BOARD_SETTINGS;
    const navLabel = document.getElementById("navNoticesLabel");
    if (navLabel) navLabel.textContent = cfg.tabLabel || DEFAULT_NOTICE_BOARD_SETTINGS.tabLabel;

    const titleEl = document.getElementById("noticesBoardTitle");
    if (titleEl) titleEl.textContent = cfg.boardTitle || DEFAULT_NOTICE_BOARD_SETTINGS.boardTitle;

    const subEl = document.getElementById("noticesBoardSubtitle");
    if (subEl) subEl.textContent = cfg.boardSubtitle || "";

    const sortEl = document.getElementById("noticeSortSelect");
    activeNoticeSortOrder = cfg.sortOrder === "desc" ? "desc" : "asc";
    if (sortEl) sortEl.value = activeNoticeSortOrder;

    const bannerEl = document.getElementById("noticeBoardBanner");
    if (bannerEl) {
        if (cfg.bannerText && cfg.bannerText.trim()) {
            bannerEl.innerHTML = `<span>📣</span><span>${escapeMemoryHtml(cfg.bannerText.trim())}</span>`;
            bannerEl.style.display = "flex";
        } else {
            bannerEl.style.display = "none";
            bannerEl.innerHTML = "";
        }
    }
}

function initNotices() {
    noticeSettings = DataStore.loadNoticeSettings(DEFAULT_NOTICE_BOARD_SETTINGS);
    allNotices = sortNoticesList(DataStore.loadNotices(), noticeSettings.sortOrder || "asc");
    if (!Array.isArray(noticeSettings.categories)) {
        noticeSettings.categories = [...DEFAULT_NOTICE_CATEGORIES];
    }
    if (!noticeSettings.categoryIcons || typeof noticeSettings.categoryIcons !== "object") {
        noticeSettings.categoryIcons = {};
    }
    syncNoticeCategoryDropdown();
    applyNoticeBoardSettings();
    renderNotices();
}

function renderNoticeFilterChips() {
    const container = document.getElementById("noticeFilterChips");
    if (!container) return;

    const categories = getNoticeCategoriesList();
    if (activeNoticeCategory !== "all" && !categories.includes(activeNoticeCategory)) {
        activeNoticeCategory = "all";
    }

    const allChip = `<button type="button" class="notice-filter-chip ${activeNoticeCategory === "all" ? "active" : ""}" data-notice-cat="all" onclick="setNoticeCategoryFilter('all')">All</button>`;
    const catChips = categories.map(cat => {
        const style = getNoticeCategoryStyle(cat);
        const isActive = activeNoticeCategory === cat;
        return `
        <span class="notice-chip-wrap has-del ${style.cls} ${isActive ? "active" : ""}">
            <button type="button" class="notice-filter-chip ${isActive ? "active" : ""}" data-notice-cat="${escapeMemoryHtml(cat)}" onclick="setNoticeCategoryFilter('${encodeURIComponent(cat)}')">${style.icon} ${escapeMemoryHtml(cat)}</button>
            <button type="button" class="notice-chip-del admin-only" onclick="deleteNoticeCategory('${encodeURIComponent(cat)}')" title="Delete category ${escapeMemoryHtml(cat)}">&times;</button>
        </span>
        `;
    }).join("");
    const addChipBtn = `<button type="button" class="notice-chip-add-btn admin-only" onclick="openNoticeCategoryModal()" title="Admin Only: Add Category">➕ Add Category</button>`;

    container.innerHTML = `${allChip}${catChips}${addChipBtn}`;
}

function setNoticeCategoryFilter(encodedOrRawCat) {
    const category = encodedOrRawCat === "all" ? "all" : decodeURIComponent(encodedOrRawCat || "all");
    activeNoticeCategory = category || "all";
    renderNoticeFilterChips();
    renderNotices();
}

function openNoticeCategoryModal() {
    if (!requireAdminAction()) return;
    const modal = document.getElementById("noticeCategoryModal");
    if (!modal) return;
    const nameEl = document.getElementById("noticeNewCategoryName");
    const iconEl = document.getElementById("noticeNewCategoryIcon");
    if (nameEl) nameEl.value = "";
    if (iconEl) iconEl.value = "📢";
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => {
        if (nameEl) nameEl.focus();
    }, 50);
}

function closeNoticeCategoryModal() {
    const modal = document.getElementById("noticeCategoryModal");
    if (modal) modal.style.display = "none";
    const panel = document.getElementById("adminPanelModal");
    if (!panel || panel.style.display !== "flex") {
        document.body.style.overflow = "";
    }
}

function handleNoticeCategoryAddSubmit(event) {
    event.preventDefault();
    if (!requireAdminAction()) return;
    const name = (document.getElementById("noticeNewCategoryName")?.value || "").trim();
    const icon = (document.getElementById("noticeNewCategoryIcon")?.value || "📢").trim();
    if (!name) {
        showToast("⚠️ Please enter a category name.");
        return;
    }

    const existing = getNoticeCategoriesList();
    if (existing.some(c => c.toLowerCase() === name.toLowerCase())) {
        showToast(`⚠️ Category "${name}" already exists.`);
        return;
    }

    noticeSettings.categories = [...existing, name];
    noticeSettings.categoryIcons = { ...(noticeSettings.categoryIcons || {}), [name]: icon };
    DataStore.saveNoticeSettings(noticeSettings);
    syncNoticeCategoryDropdown();
    renderNoticeFilterChips();
    closeNoticeCategoryModal();
    showToast(`✅ Category "${name}" added!`);
}

function deleteNoticeCategory(encodedCat) {
    if (!requireAdminAction()) return;
    const cat = decodeURIComponent(encodedCat || "");
    if (!cat) return;

    requestTypedDelete(`Category "${cat}"`, () => {
        const current = getNoticeCategoriesList();
        noticeSettings.categories = current.filter(c => c !== cat);
        if (noticeSettings.categoryIcons && noticeSettings.categoryIcons[cat]) {
            const copy = { ...noticeSettings.categoryIcons };
            delete copy[cat];
            noticeSettings.categoryIcons = copy;
        }
        DataStore.saveNoticeSettings(noticeSettings);
        if (activeNoticeCategory === cat) {
            activeNoticeCategory = "all";
        }
        syncNoticeCategoryDropdown();
        renderNotices();
        showToast(`🗑️ Category "${cat}" removed!`);
    });
}

function getTodayMidnightTimestamp() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

function isNoticeEnded(notice, todayTs = getTodayMidnightTimestamp()) {
    const ts = getNoticeDateTimestamp(notice?.date);
    return ts !== null && ts < todayTs;
}

let showEndedNotices = true;

function toggleEndedNoticesVisibility() {
    showEndedNotices = !showEndedNotices;
    const container = document.getElementById("endedNoticesContainer");
    const btn = document.getElementById("toggleEndedNoticesBtn");
    if (container) container.style.display = showEndedNotices ? "grid" : "none";
    if (btn) btn.textContent = showEndedNotices ? "Hide Ended Notices" : "Show Ended Notices";
}

function updateNoticeCountUI() {
    const todayTs = getTodayMidnightTimestamp();
    const activeCount = allNotices.filter(n => !isNoticeEnded(n, todayTs)).length;
    const endedCount = allNotices.length - activeCount;

    const countPill = document.getElementById("noticesCountPill");
    if (countPill) {
        countPill.textContent = endedCount > 0
            ? `📢 ${activeCount} Active • ⏳ ${endedCount} Ended`
            : `📢 ${activeCount} ${activeCount === 1 ? "Notice" : "Notices"}`;
    }
    const navBadge = document.getElementById("navNoticesBadge");
    if (navBadge) {
        if (activeCount > 0) {
            navBadge.textContent = String(activeCount);
            navBadge.style.display = "inline-flex";
        } else {
            navBadge.style.display = "none";
        }
    }
    const adminCount = document.getElementById("adminCountNotices");
    if (adminCount) adminCount.textContent = allNotices.length;
}

function buildNoticeCardHtml(n, idx, isEnded = false) {
    const style = getNoticeCategoryStyle(n.category);
    const safeUrl = n.link ? normalizeSafeDriveUrl(n.link) : "";
    const linkText = (n.linkLabel || "").trim() || "🔗 Open Link";
    const themeClass = NOTICE_THEME_COLORS.includes(n.theme) ? `accent-${n.theme}` : style.cls;
    const safePhoto = n.photo && !/^javascript:/i.test(n.photo) ? n.photo : "";
    const hasFooter = Boolean((n.postedBy && n.postedBy.trim()) || safeUrl);

    return `
    <article class="notice-card ${themeClass} ${n.pinned && !isEnded ? "is-pinned" : ""} ${isEnded ? "is-ended" : ""}">
        <div class="notice-card-top">
            <div class="notice-badges-wrap">
                <span class="notice-serial-badge">#${idx + 1}</span>
                <span class="notice-cat-badge ${style.cls}">${style.icon} ${escapeMemoryHtml(n.category || "General")}</span>
                ${isEnded ? '<span class="notice-ended-badge">⏳ Ended</span>' : (n.pinned ? '<span class="notice-pin-badge">📌 Pinned</span>' : "")}
                ${n.courseTag ? `<span class="notice-course-tag">${escapeMemoryHtml(n.courseTag)}</span>` : ""}
            </div>
            <span class="notice-date-text">📅 ${escapeMemoryHtml(formatNoticeDisplayDate(n.date))}</span>
        </div>
        <h3 class="notice-title">${escapeMemoryHtml(n.title)}</h3>
        ${n.timeNote ? `<span class="notice-time-badge">⏰ ${escapeMemoryHtml(n.timeNote)}</span>` : ""}
        <p class="notice-body">${escapeMemoryHtml(n.message)}</p>
        ${safePhoto ? `
            <div class="notice-card-image-wrap">
                <img src="${safePhoto}" alt="${escapeMemoryHtml(n.title)}" onclick="openMemoryModal(this.src, this.alt)">
            </div>
        ` : ""}
        ${hasFooter ? `
            <div class="notice-card-footer">
                ${n.postedBy && n.postedBy.trim() ? `<span class="notice-posted-by">👤 ${escapeMemoryHtml(n.postedBy.trim())}</span>` : '<span></span>'}
                ${safeUrl ? `<a href="${escapeMemoryHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm notice-link-btn">${escapeMemoryHtml(linkText)}</a>` : ""}
            </div>
        ` : ""}
        <div class="admin-card-actions admin-only">
            ${!isEnded ? `<button type="button" class="btn-admin-mini edit" onclick="togglePinNotice('${encodeURIComponent(n.id)}')">${n.pinned ? "📌 Unpin" : "📌 Pin"}</button>` : ""}
            <button type="button" class="btn-admin-mini edit" onclick="openNoticeFormModal('${encodeURIComponent(n.id)}')">✏️ Edit</button>
            <button type="button" class="btn-admin-mini edit" onclick="duplicateNotice('${encodeURIComponent(n.id)}')">📋 Copy</button>
            <button type="button" class="btn-admin-mini del" onclick="deleteNotice('${encodeURIComponent(n.id)}')">🗑️ Delete</button>
        </div>
    </article>
    `;
}

function renderNotices() {
    const container = document.getElementById("noticesContainer");
    const classUpdatesWrapper = document.getElementById("classUpdatesWrapper");
    const classUpdatesContainer = document.getElementById("classUpdatesContainer");
    const classUpdatesCountPill = document.getElementById("classUpdatesCountPill");
    const otherNoticesWrapper = document.getElementById("otherNoticesWrapper");
    const otherNoticesHeader = document.getElementById("otherNoticesHeader");
    const otherNoticesCountPill = document.getElementById("otherNoticesCountPill");
    const emptyEl = document.getElementById("noNoticesMsg");
    const endedWrapper = document.getElementById("endedNoticesWrapper");
    const endedContainer = document.getElementById("endedNoticesContainer");
    const endedCountPill = document.getElementById("endedNoticesCountPill");
    if (!container) return;

    renderNoticeFilterChips();
    updateNoticeCountUI();

    const todayTs = getTodayMidnightTimestamp();
    const cfg = noticeSettings || DEFAULT_NOTICE_BOARD_SETTINGS;
    const q = (document.getElementById("noticeSearchInput")?.value || "").toLowerCase().trim();

    const filtered = allNotices.filter(n => {
        const catMatch = activeNoticeCategory === "all" || n.category === activeNoticeCategory;
        if (!catMatch) return false;
        if (!q) return true;
        return (
            (n.title && n.title.toLowerCase().includes(q)) ||
            (n.message && n.message.toLowerCase().includes(q)) ||
            (n.courseTag && n.courseTag.toLowerCase().includes(q)) ||
            (n.category && n.category.toLowerCase().includes(q)) ||
            (n.timeNote && n.timeNote.toLowerCase().includes(q)) ||
            (n.postedBy && n.postedBy.toLowerCase().includes(q))
        );
    });

    const activeAll = sortNoticesList(
        filtered.filter(n => !isNoticeEnded(n, todayTs)),
        activeNoticeSortOrder
    );
    const activeClassUpdates = activeAll.filter(n => n.category === "Class Update");
    const activeOtherNotices = activeAll.filter(n => n.category !== "Class Update");
    const endedSorted = sortNoticesList(
        filtered.filter(n => isNoticeEnded(n, todayTs)),
        "desc"
    );

    if (classUpdatesWrapper && classUpdatesContainer) {
        if (activeClassUpdates.length > 0) {
            classUpdatesWrapper.style.display = "block";
            if (classUpdatesCountPill) {
                classUpdatesCountPill.textContent = `${activeClassUpdates.length} ${activeClassUpdates.length === 1 ? "Update" : "Updates"}`;
            }
            classUpdatesContainer.innerHTML = activeClassUpdates.map((n, idx) => buildNoticeCardHtml(n, idx, false)).join("");
        } else {
            classUpdatesWrapper.style.display = "none";
            classUpdatesContainer.innerHTML = "";
        }
    }

    if (otherNoticesWrapper) {
        if (activeOtherNotices.length > 0) {
            otherNoticesWrapper.style.display = "block";
            if (otherNoticesHeader) {
                otherNoticesHeader.style.display = "flex";
            }
            if (otherNoticesCountPill) {
                otherNoticesCountPill.textContent = `${activeOtherNotices.length} ${activeOtherNotices.length === 1 ? "Notice" : "Notices"}`;
            }
            container.innerHTML = activeOtherNotices.map((n, idx) => buildNoticeCardHtml(n, idx, false)).join("");
        } else {
            otherNoticesWrapper.style.display = "none";
            container.innerHTML = "";
        }
    }

    if (activeAll.length === 0) {
        if (emptyEl) {
            emptyEl.style.display = "block";
            const h3 = document.getElementById("noNoticesTitle") || emptyEl.querySelector("h3");
            const p = document.getElementById("noNoticesDesc") || emptyEl.querySelector("p");
            if (endedSorted.length > 0) {
                if (h3) h3.textContent = "No active notices or class updates right now";
                if (p) p.textContent = "Previous items have automatically moved to End Notice below.";
            } else if (allNotices.length > 0) {
                if (h3) h3.textContent = "No matching notices or class updates found";
                if (p) p.textContent = "Try clearing the search query or selecting All categories.";
            } else {
                if (h3) h3.textContent = cfg.emptyTitle || DEFAULT_NOTICE_BOARD_SETTINGS.emptyTitle;
                if (p) p.textContent = cfg.emptyDesc || DEFAULT_NOTICE_BOARD_SETTINGS.emptyDesc;
            }
        }
    } else if (emptyEl) {
        emptyEl.style.display = "none";
    }

    if (endedWrapper && endedContainer) {
        if (endedSorted.length > 0) {
            endedWrapper.style.display = "block";
            if (endedCountPill) endedCountPill.textContent = `${endedSorted.length} Ended`;
            endedContainer.style.display = showEndedNotices ? "grid" : "none";
            endedContainer.innerHTML = endedSorted.map((n, idx) => buildNoticeCardHtml(n, idx, true)).join("");
        } else {
            endedWrapper.style.display = "none";
            endedContainer.innerHTML = "";
        }
    }
}

function renderAdminNoticeList() {
    const listEl = document.getElementById("adminNoticeList");
    if (!listEl) return;
    const todayTs = getTodayMidnightTimestamp();
    const sorted = [
        ...sortNoticesList(allNotices.filter(n => !isNoticeEnded(n, todayTs)), activeNoticeSortOrder),
        ...sortNoticesList(allNotices.filter(n => isNoticeEnded(n, todayTs)), "desc")
    ];
    if (sorted.length === 0) {
        listEl.innerHTML = '<div class="admin-pane-note">No notices posted yet. Click "+ Add Notice" above.</div>';
        return;
    }
    listEl.innerHTML = sorted.map((n, idx) => {
        const ended = isNoticeEnded(n, todayTs);
        return `
        <div class="admin-list-item">
            <div class="admin-list-left">
                <div class="admin-list-info">
                    <strong>#${idx + 1} ${n.pinned && !ended ? "📌 " : ""}${escapeMemoryHtml(n.title)} ${ended ? '<span class="notice-ended-badge">Ended</span>' : ""}</strong>
                    <span>${escapeMemoryHtml(n.category || "General")}${n.courseTag ? ` &bull; ${escapeMemoryHtml(n.courseTag)}` : ""} &bull; ${escapeMemoryHtml(formatNoticeDisplayDate(n.date))}${n.timeNote ? ` (${escapeMemoryHtml(n.timeNote)})` : ""}</span>
                </div>
            </div>
            <div class="admin-list-actions">
                ${!ended ? `<button type="button" class="btn-admin-mini edit" onclick="togglePinNotice('${encodeURIComponent(n.id)}')">${n.pinned ? "Unpin" : "Pin"}</button>` : ""}
                <button type="button" class="btn-admin-mini edit" onclick="openNoticeFormModal('${encodeURIComponent(n.id)}')">✏️ Edit</button>
                <button type="button" class="btn-admin-mini del" onclick="deleteNotice('${encodeURIComponent(n.id)}')">🗑️ Delete</button>
            </div>
        </div>
        `;
    }).join("");
}

function setNoticePhotoPreview(photoUrl) {
    currentNoticePhotoData = photoUrl || "";
    const wrap = document.getElementById("noticePhotoPreviewWrap");
    const img = document.getElementById("noticePhotoPreviewImg");
    const clearBtn = document.getElementById("clearNoticePhotoBtn");
    if (currentNoticePhotoData) {
        if (img) img.src = currentNoticePhotoData;
        if (wrap) wrap.style.display = "block";
        if (clearBtn) clearBtn.style.display = "inline-flex";
    } else {
        if (img) img.src = "";
        if (wrap) wrap.style.display = "none";
        if (clearBtn) clearBtn.style.display = "none";
    }
}

function handleNoticePhotoUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) {
        showToast("⚠️ Please select a valid image file.");
        return;
    }
    if (file.size > 8 * 1024 * 1024) {
        showToast("⚠️ Image size is too large (Max: 8MB).");
        return;
    }
    const reader = new FileReader();
    reader.onload = async (e) => {
        const compressed = await resizeImageBeforeSave(e.target.result, 1200, 900, 0.82);
        setNoticePhotoPreview(compressed);
        showToast("📸 Notice image attached!");
    };
    reader.readAsDataURL(file);
}

function clearNoticePhoto() {
    const fileInput = document.getElementById("noticeInputPhotoFile");
    if (fileInput) fileInput.value = "";
    setNoticePhotoPreview("");
}

function handleNoticeCategorySelectChange() {
    const sel = document.getElementById("noticeInputCategory");
    const customWrap = document.getElementById("noticeCustomCategoryWrap");
    const customInput = document.getElementById("noticeInputCustomCategory");
    if (!sel || !customWrap) return;

    const isCustom = sel.value === "__custom__";
    customWrap.style.display = isCustom ? "block" : "none";
    if (customInput) {
        customInput.required = isCustom;
        if (isCustom) {
            setTimeout(() => customInput.focus(), 30);
        }
    }
}

function openNoticeFormModal(encodedId = "", defaultCategory = "Class Update") {
    if (!requireAdminAction()) return;
    const modal = document.getElementById("noticeFormModal");
    if (!modal) return;

    syncNoticeCategoryDropdown();

    const id = encodedId ? decodeURIComponent(encodedId) : "";
    const notice = id ? allNotices.find(n => String(n.id) === String(id)) : null;
    const todayIso = new Date().toISOString().split("T")[0];
    const targetCat = (notice?.category || defaultCategory || "Class Update").trim();
    const isClassUpdateMode = targetCat === "Class Update";

    document.getElementById("noticeEditId").value = notice ? String(notice.id) : "";
    document.getElementById("noticeFormTitle").textContent = notice
        ? (isClassUpdateMode ? "Edit Class Update" : "Edit Notice")
        : (isClassUpdateMode ? "Add Class Update" : "Add New Notice");
    document.getElementById("saveNoticeBtn").textContent = notice
        ? "💾 Save Changes"
        : (isClassUpdateMode ? "📢 Publish Class Update" : "💾 Publish Notice");
    document.getElementById("noticeInputTitle").value = notice?.title || "";

    const catSelect = document.getElementById("noticeInputCategory");
    const customCatInput = document.getElementById("noticeInputCustomCategory");
    const hasPreset = Array.from(catSelect.options).some(opt => opt.value === targetCat && opt.value !== "__custom__");
    if (hasPreset) {
        catSelect.value = targetCat;
        if (customCatInput) customCatInput.value = "";
    } else {
        catSelect.value = "__custom__";
        if (customCatInput) customCatInput.value = targetCat;
    }
    handleNoticeCategorySelectChange();

    document.getElementById("noticeInputTheme").value = notice?.theme || "auto";
    document.getElementById("noticeInputDate").value = notice?.date || todayIso;
    document.getElementById("noticeInputTime").value = notice?.timeNote || "";
    document.getElementById("noticeInputCourseTag").value = notice?.courseTag || "";
    document.getElementById("noticeInputPostedBy").value = notice ? (notice.postedBy || "") : "Admin / CR";
    document.getElementById("noticeInputMessage").value = notice?.message || "";
    document.getElementById("noticeInputLink").value = notice?.link || "";
    document.getElementById("noticeInputLinkLabel").value = notice?.linkLabel || "";
    document.getElementById("noticeInputPinned").checked = Boolean(notice?.pinned);

    const fileInput = document.getElementById("noticeInputPhotoFile");
    if (fileInput) fileInput.value = "";
    setNoticePhotoPreview(notice?.photo || "");

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => {
        document.getElementById("noticeInputTitle")?.focus();
    }, 50);
}

function closeNoticeFormModal() {
    const modal = document.getElementById("noticeFormModal");
    if (modal) modal.style.display = "none";
    const panel = document.getElementById("adminPanelModal");
    if (!panel || panel.style.display !== "flex") {
        document.body.style.overflow = "";
    }
}

function handleNoticeFormSubmit(event) {
    event.preventDefault();
    if (!requireAdminAction()) return;

    const editId = document.getElementById("noticeEditId").value.trim();
    const title = document.getElementById("noticeInputTitle").value.trim();
    const rawCat = document.getElementById("noticeInputCategory").value;
    const customCat = (document.getElementById("noticeInputCustomCategory")?.value || "").trim();
    const category = rawCat === "__custom__" ? customCat : (rawCat.trim() || "Class Update");
    const theme = document.getElementById("noticeInputTheme").value || "auto";
    const date = document.getElementById("noticeInputDate").value.trim();
    const timeNote = document.getElementById("noticeInputTime").value.trim();
    const courseTag = document.getElementById("noticeInputCourseTag").value.trim();
    const postedBy = document.getElementById("noticeInputPostedBy").value.trim();
    const message = document.getElementById("noticeInputMessage").value.trim();
    const rawLink = document.getElementById("noticeInputLink").value.trim();
    const link = rawLink ? normalizeSafeDriveUrl(rawLink) : "";
    const linkLabel = document.getElementById("noticeInputLinkLabel").value.trim();
    const pinned = Boolean(document.getElementById("noticeInputPinned").checked);

    if (rawCat === "__custom__" && !customCat) {
        showToast("⚠️ Please enter a custom category name.");
        return;
    }

    if (!title || !date || !message) {
        showToast("⚠️ Please enter Notice Title, Date, and Notice Details.");
        return;
    }

    const existing = editId ? allNotices.find(n => String(n.id) === String(editId)) : null;
    const payload = {
        id: editId || `ntc-${Date.now()}`,
        title,
        category,
        theme,
        date,
        timeNote,
        courseTag,
        postedBy,
        message,
        link,
        linkLabel,
        photo: currentNoticePhotoData || "",
        pinned,
        createdAt: existing?.createdAt || Date.now()
    };

    const previous = JSON.stringify(allNotices);
    if (editId) {
        const idx = allNotices.findIndex(n => String(n.id) === String(editId));
        if (idx !== -1) allNotices[idx] = payload;
    } else {
        allNotices.push(payload);
    }
    allNotices = sortNoticesList(allNotices, activeNoticeSortOrder);

    if (!DataStore.saveNotices(allNotices)) {
        allNotices = JSON.parse(previous);
        showToast("⚠️ Could not save notice locally (image/data may exceed browser storage).");
        return;
    }

    const currentCats = getNoticeCategoriesList();
    if (category && !currentCats.some(c => c.toLowerCase() === category.toLowerCase())) {
        noticeSettings.categories = [...currentCats, category];
        DataStore.saveNoticeSettings(noticeSettings);
        syncNoticeCategoryDropdown();
    }

    renderNotices();
    renderAdminNoticeList();
    closeNoticeFormModal();
    showToast(editId ? "✅ Notice updated!" : "📢 Notice published!");
}

function duplicateNotice(encodedId) {
    if (!requireAdminAction()) return;
    const id = decodeURIComponent(encodedId);
    const src = allNotices.find(n => String(n.id) === String(id));
    if (!src) return;

    const copy = {
        ...src,
        id: `ntc-${Date.now()}`,
        title: `${src.title} (Copy)`,
        pinned: false,
        createdAt: Date.now()
    };
    const previous = JSON.stringify(allNotices);
    allNotices = sortNoticesList([...allNotices, copy], activeNoticeSortOrder);
    if (!DataStore.saveNotices(allNotices)) {
        allNotices = JSON.parse(previous);
        showToast("⚠️ Could not duplicate notice locally.");
        return;
    }
    renderNotices();
    renderAdminNoticeList();
    showToast("📋 Notice duplicated — edit anytime!");
}

function togglePinNotice(encodedId) {
    if (!requireAdminAction()) return;
    const id = decodeURIComponent(encodedId);
    const idx = allNotices.findIndex(n => String(n.id) === String(id));
    if (idx === -1) return;

    allNotices[idx] = { ...allNotices[idx], pinned: !allNotices[idx].pinned };
    allNotices = sortNoticesList(allNotices, activeNoticeSortOrder);
    DataStore.saveNotices(allNotices);
    renderNotices();
    renderAdminNoticeList();
    showToast(allNotices[idx].pinned ? "📌 Notice pinned to top!" : "Notice unpinned.");
}

function deleteNotice(encodedId) {
    if (!requireAdminAction()) return;
    const id = decodeURIComponent(encodedId);
    const notice = allNotices.find(n => String(n.id) === String(id));
    if (!notice) return;

    requestTypedDelete(`Notice "${notice.title}"`, () => {
        allNotices = allNotices.filter(n => String(n.id) !== String(id));
        DataStore.saveNotices(allNotices);
        renderNotices();
        renderAdminNoticeList();
        showToast("🗑️ Notice removed!");
    });
}

function openNoticeBoardConfigModal() {
    if (!requireAdminAction()) return;
    const modal = document.getElementById("noticeBoardConfigModal");
    if (!modal) return;
    const cfg = noticeSettings || DEFAULT_NOTICE_BOARD_SETTINGS;
    document.getElementById("noticeCfgTabLabel").value = cfg.tabLabel || DEFAULT_NOTICE_BOARD_SETTINGS.tabLabel;
    document.getElementById("noticeCfgTitle").value = cfg.boardTitle || DEFAULT_NOTICE_BOARD_SETTINGS.boardTitle;
    document.getElementById("noticeCfgSubtitle").value = cfg.boardSubtitle || "";
    document.getElementById("noticeCfgBanner").value = cfg.bannerText || "";
    document.getElementById("noticeCfgEmptyTitle").value = cfg.emptyTitle || DEFAULT_NOTICE_BOARD_SETTINGS.emptyTitle;
    document.getElementById("noticeCfgEmptyDesc").value = cfg.emptyDesc || DEFAULT_NOTICE_BOARD_SETTINGS.emptyDesc;
    document.getElementById("noticeCfgDefaultSort").value = cfg.sortOrder || "asc";

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => {
        document.getElementById("noticeCfgTabLabel")?.focus();
    }, 50);
}

function closeNoticeBoardConfigModal() {
    const modal = document.getElementById("noticeBoardConfigModal");
    if (modal) modal.style.display = "none";
    const panel = document.getElementById("adminPanelModal");
    if (!panel || panel.style.display !== "flex") {
        document.body.style.overflow = "";
    }
}

function handleNoticeBoardConfigSubmit(event) {
    event.preventDefault();
    if (!requireAdminAction()) return;

    const updated = {
        ...noticeSettings,
        tabLabel: document.getElementById("noticeCfgTabLabel").value.trim() || DEFAULT_NOTICE_BOARD_SETTINGS.tabLabel,
        boardTitle: document.getElementById("noticeCfgTitle").value.trim() || DEFAULT_NOTICE_BOARD_SETTINGS.boardTitle,
        boardSubtitle: document.getElementById("noticeCfgSubtitle").value.trim(),
        bannerText: document.getElementById("noticeCfgBanner").value.trim(),
        emptyTitle: document.getElementById("noticeCfgEmptyTitle").value.trim() || DEFAULT_NOTICE_BOARD_SETTINGS.emptyTitle,
        emptyDesc: document.getElementById("noticeCfgEmptyDesc").value.trim() || DEFAULT_NOTICE_BOARD_SETTINGS.emptyDesc,
        sortOrder: document.getElementById("noticeCfgDefaultSort").value === "desc" ? "desc" : "asc"
    };

    noticeSettings = updated;
    DataStore.saveNoticeSettings(noticeSettings);
    applyNoticeBoardSettings();
    allNotices = sortNoticesList(allNotices, noticeSettings.sortOrder);
    renderNotices();
    renderAdminNoticeList();
    closeNoticeBoardConfigModal();
    showToast("✅ Notice Board settings saved!");
}

function resetNoticeBoardSettingsDefault() {
    if (!requireAdminAction()) return;
    localStorage.removeItem(DataStore.KEYS.NOTICE_SETTINGS);
    noticeSettings = {
        ...DEFAULT_NOTICE_BOARD_SETTINGS,
        categories: [...DEFAULT_NOTICE_CATEGORIES],
        categoryIcons: {}
    };
    syncNoticeCategoryDropdown();
    applyNoticeBoardSettings();
    renderNotices();
    closeNoticeBoardConfigModal();
    showToast("↺ Notice Board settings reset to defaults!");
}

// --- Settings & Export ---
function exportAdminJson(type) {
    if (!requireAdminAction()) return;
    const map = {
        faculty: { data: allFaculty, filename: "faculty.json" },
        notices: { data: { settings: noticeSettings, notices: allNotices }, filename: "notices.json" },
        crs: { data: allCRs, filename: "crs.json" },
        drives: { data: allDriveLinks, filename: "drives.json" },
        students: { data: allStudents, filename: "students.json" }
    };
    const target = map[type] || map.students;
    const blob = new Blob([JSON.stringify(target.data, null, 2)], { type: "application/json;charset=utf-8" });
    triggerFileDownload(blob, target.filename);
    showToast(`📥 Exported ${target.filename}!`);
}

function handleAdminCredsUpdate(event) {
    event.preventDefault();
    if (!requireAdminAction()) return;
    const newUser = document.getElementById("adminNewUser").value.trim();
    const newPass = document.getElementById("adminNewPass").value;
    if (!newUser || newPass.length < 4) {
        showToast("⚠️ Enter a valid username and password (min 4 characters).");
        return;
    }
    localStorage.setItem(DataStore.KEYS.ADMIN_CREDS, JSON.stringify({ username: newUser, password: newPass }));
    document.getElementById("adminNewUser").value = "";
    document.getElementById("adminNewPass").value = "";
    showToast("🔑 Admin credentials updated locally!");
}

async function resetAdminLocalData() {
    if (!requireAdminAction()) return;
    if (!confirm("Reset local student, faculty, notice, CR & Drive edits back to defaults?")) return;
    localStorage.removeItem(DataStore.KEYS.STUDENTS);
    localStorage.removeItem(DataStore.KEYS.FACULTY);
    localStorage.removeItem(DataStore.KEYS.NOTICES);
    localStorage.removeItem(DataStore.KEYS.NOTICE_SETTINGS);
    localStorage.removeItem(DataStore.KEYS.CRS);
    localStorage.removeItem(DataStore.KEYS.DRIVES);
    allStudents = await DataStore.loadStudents();
    allFaculty = await DataStore.loadFaculty();
    allNotices = [];
    noticeSettings = { ...DEFAULT_NOTICE_BOARD_SETTINGS };
    allCRs = buildDefaultCRs();
    allDriveLinks = [];
    applyNoticeBoardSettings();
    syncStudentViews();
    syncFacultyViews();
    renderNotices();
    renderAdminNoticeList();
    renderCRs();
    renderAdminCrList();
    renderDrives();
    renderAdminDriveList();
    showToast("🔄 Restored original students, faculty, notices, CRs & Drive links!");
}


if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
