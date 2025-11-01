import { AngleOption, Gender, Ethnicity, AgeRange, ThemeOption, ProductTypeOption } from './types';
import type { PosePosition } from './types';

export const ANGLE_OPTIONS: AngleOption[] = [
    { value: 'Random (Surprise Me)', label: 'Random (Surprise Me)' },
    { value: 'Extreme close-up (ECU)', label: 'Extreme close-up (ECU)' },
    { value: 'Close-up (CU)', label: 'Close-up (CU)' },
    { value: 'Medium close-up (MCU)', label: 'Medium close-up (MCU)' },
    { value: 'Medium shot (MS)', label: 'Medium shot (MS)' },
    { value: 'Medium long shot (MLS)', label: 'Medium long shot (MLS)' },
    { value: 'Long shot (LS)', label: 'Long shot (LS)' },
    { value: 'Extreme long shot (ELS)', label: 'Extreme long shot (ELS)' },
    { value: 'Over the shoulder (OTS)', label: 'Over the shoulder (OTS)' },
    { value: 'Point of view (POV)', label: 'Point of view (POV)' },
    { value: 'High angle', label: 'High angle' },
    { value: 'Low angle', label: 'Low angle' },
    { value: 'Eye level', label: 'Eye level' },
    { value: "Bird's eye view", label: "Bird's eye view" },
    { value: "Worm's eye view", label: "Worm's eye view" },
    { value: 'Dutch angle (tilt)', label: 'Dutch angle (tilt)' },
    { value: 'Two-shot', label: 'Two-shot' },
    { value: 'Full shot', label: 'Full shot' },
    { value: 'Cowboy shot', label: 'Cowboy shot' },
    { value: 'Tracking shot', label: 'Tracking shot' },
    { value: 'Aerial shot', label: 'Aerial shot' },
];

export const THEME_OPTIONS: ThemeOption[] = [
    { value: 'Luxury', label: 'Luxury' },
    { value: 'Streetwear', label: 'Streetwear' },
    { value: 'Casual', label: 'Casual' },
    { value: 'Minimalist', label: 'Minimalist' },
    { value: 'Vintage', label: 'Vintage' },
    { value: 'Studio', label: 'Studio' },
    { value: 'Cafe', label: 'Cafe' },
    { value: 'Fantasy', label: 'Fantasy' },
    { value: 'Sci-fi', label: 'Sci-fi' },
    { value: 'Manual', label: 'Manual' },
];

export const PRODUCT_TYPE_OPTIONS: ProductTypeOption[] = [
    { value: 'fashion', label: 'Fesyen (Pakaian)' },
    { value: 'food_drink', label: 'Makanan & Minuman' },
    { value: 'handheld_object', label: 'Objek Genggam' },
    { value: 'other', label: 'Lainnya' },
];

export const GENDERS: { value: Gender, label: string }[] = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
];

export const ETHNICITIES: { value: Ethnicity, label: string }[] = [
    { value: 'Asian', label: 'Asian' },
    { value: 'Caucasian', label: 'Caucasian' },
    { value: 'African', label: 'African' },
    { value: 'Hispanic', label: 'Hispanic' },
    { value: 'Middle Eastern', label: 'Middle Eastern' },
];

export const AGE_RANGES: { value: AgeRange, label: string }[] = [
    { value: '1-5', label: '1-5' },
    { value: '6-10', label: '6-10' },
    { value: '11-17', label: '11-17' },
    { value: '18-25', label: '18-25' },
    { value: '25-35', label: '25-35' },
    { value: '35-45', label: '35-45' },
    { value: '45+', label: '45+' },
];

export const STANDING_POSES: string[] = [
    "The Classic S-Curve: Berdiri, letakkan berat badan pada kaki belakang. Silangkan kaki depan sedikit ke samping, lutut sedikit ditekuk. Posisikan pinggul ke satu sisi, bahu ke sisi berlawanan. Kedua tangan rileks atau salah satu di pinggul.",
    "Power Stance / Akimbo: Berdiri tegak dengan kaki dibuka selebar pinggul. Letakkan kedua tangan di pinggul (membentuk sudut 'akimbo'). Dagu sedikit terangkat, tatapan tajam dan lurus ke kamera.",
    "Asymmetrical Lean (Sandaran): Bersandar ke dinding atau properti. Kaki yang dekat dengan sandaran ditekuk, kaki yang lain lurus dan sedikit disilangkan di depan. Tangan dimasukkan ke saku atau memegang sandaran.",
    "The Stride (Berjalan): Ambil satu langkah ke depan, kaki belakang terangkat pada ujung jari kaki, seolah sedang berjalan. Pandangan lurus ke depan atau ke bawah. Gerakkan lengan secara alami seperti saat berjalan.",
    "Side Profile Look: Berdiri menyamping 90° dari kamera. Putar hanya kepala dan tatapan mata ke arah kamera. Satu tangan bisa diletakkan di pinggul atau menyentuh bahu.",
    "Tangan di Belakang: Berdiri tegak. Satukan kedua tangan di belakang punggung. Rilekskan bahu. Kaki sejajar atau salah satu kaki ditekuk ringan. Memberi kesan anggun dan menonjolkan bagian atas tubuh.",
    "Wall Slide: Berdiri bersandar sepenuhnya di dinding. Kaki dibuka sedikit. Angkat salah satu tangan, sentuh dinding di atas kepala, tangan yang lain rileks atau di saku. Memberikan ilusi ketinggian.",
    "Crossed Legs & Hand-to-Hair: Berdiri dengan satu kaki disilangkan di depan kaki yang lain (berat di kaki belakang). Angkat satu tangan perlahan, menyentuh rambut atau tengkuk. Tatapan lembut ke kamera.",
    "The 'K' Shape: Berdiri dengan satu kaki lurus dan kaki yang lain ditekuk ke depan (seperti sedang mengambil langkah besar namun statis). Kedua tangan rileks di samping tubuh. Memberikan kesan dinamis dan energik.",
    "Shoulder Pop: Berdiri dengan kaki sejajar. Condongkan sedikit berat badan ke satu sisi (misal, kiri), sehingga bahu kanan terlihat lebih tinggi. Kedua tangan memegang ujung pakaian/jaket atau di pinggul.",
];

export const SITTING_POSES: string[] = [
    "Elegant Cross: Duduk di tepi kursi/bangku. Punggung tegak, bahu ditarik ke belakang. Silangkan kaki di pergelangan kaki (bukan di lutut). Letakkan kedua tangan secara rileks di pangkuan.",
    "Casual Floor Sit (Terkulai): Duduk di lantai atau karpet. Tekuk satu lutut ke atas, kaki yang lain lurus ke samping. Posisikan siku pada lutut yang ditekuk, tangan menyangga dagu atau wajah.",
    "The Lean Back (Sofa/Kursi): Duduk santai di sofa atau kursi. Sandarkan punggung. Silangkan kaki rileks. Salah satu tangan diletakkan di sandaran kursi atau di belakang kepala.",
    "Knee-Up Focus: Duduk di lantai atau bangku rendah. Tekuk kedua lutut ke atas (mendekati dada). Peluk lutut dengan kedua tangan. Arahkan pandangan ke samping atau ke bawah.",
    "The Candid Side View: Duduk menyamping di kursi/sofa. Sandarkan lengan di sandaran kursi. Kaki ditekuk ke bawah. Putar tubuh bagian atas dan wajah sedikit ke arah kamera, seolah terkejut saat dipanggil.",
    "Duduk Menyila (Cross-Legged): Duduk bersila di lantai atau di atas bantal. Punggung tegak. Kedua tangan diletakkan di atas lutut. Pandangan bisa lurus atau mata sedikit terpejam (kesan meditatif).",
    "Pergelangan Kaki Ditekuk: Duduk di lantai dengan kedua kaki diluruskan ke depan. Tarik pergelangan kaki ke belakang sehingga jari-jari kaki mengarah ke langit-langit (ini menegaskan otot kaki). Tangan di samping pinggul.",
    "One Leg Up: Duduk di bangku atau tangga. Satu kaki di atas permukaan bangku/tangga dengan lutut tertekuk. Kaki yang lain rileks ke bawah. Tangan memegang lutut atau pergelangan kaki yang terangkat.",
    "The Chin Rest (Di Meja): Duduk di depan meja. Posisikan kedua siku di atas meja. Kedua tangan menyangga dagu, atau jari-jari menyentuh pipi. Memberikan fokus pada ekspresi wajah.",
    "The Drama Drape: Duduk di tepi kursi atau permukaan tinggi. Biarkan satu atau kedua kaki menjuntai ke bawah secara rileks. Punggung tegak. Condongkan tubuh sedikit ke depan untuk ilusi dinamis.",
];


// Function to shuffle an array
const shuffleArray = <T>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

export const getPoses = (position: PosePosition, count: number) => {
    let sourcePoses: string[] = [];
    if (position === 'standing') {
        sourcePoses = STANDING_POSES;
    } else if (position === 'sitting') {
        sourcePoses = SITTING_POSES;
    } else { // both
        sourcePoses = [...STANDING_POSES, ...SITTING_POSES];
    }
    return shuffleArray(sourcePoses).slice(0, count);
};

export const getRandomAngles = (count: number) => shuffleArray(ANGLE_OPTIONS.slice(1)).slice(0, count); // Exclude "Random"
