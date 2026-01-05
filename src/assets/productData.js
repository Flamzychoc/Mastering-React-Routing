import play5 from '../assets/play5.jfif'
import Xbox_controller from '../assets/Xbox_controller.jfif'
import Camera from '../assets/Camera.jfif'
import HP_Pavilion_Laptop from '../assets/HP_Pavilion_Laptop.jpg'
import hp_computer from '../assets/hp_computer.webp'

export const MAIN_PRODUCT = {
  name: "HP Pavilion All-in-One 27-ca2000, 27”",
  image: hp_computer,
  specs: [
    "Windows 11 Home",
    "Intel® Core™ i5-13400T (upto 4.2GHz, 10 cores)",
    "NVIDIA GeForce GTX 1650 (4GB)",
    "16GB DDR4 RAM",
    "512GB SSD",
    "27\" FHD 1920×1080",
    "NTSC Non-touch screen"
  ],
  description: `The HP Pavilion All-in-One is simply all you need. A desktop designed to keep you productive for streaming or gaming with a flicker-free display and killer audio experience. The low blue light filter keeps your eyes happier for longer and the pop-up privacy camera is great for video calls. Feel good about your choice with a sustainable design.`,
  technicalInfo: "Technical details regarding the 13th Gen Intel processor and NVIDIA architecture...",
};

export const RELATED_PRODUCTS = [
  { id: 1, name: "PlayStation 5", img: play5 },
  { id: 2, name: "HP Pavilion Laptop", img: HP_Pavilion_Laptop },
  { id: 3, name: "Xbox Controller", img: Xbox_controller },
  { id: 4, name: "Canon DSLR Camera", img: Camera },
];
