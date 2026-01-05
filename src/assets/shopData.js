import play5 from '../assets/play5.jfif'
import Xbox_controller from '../assets/Xbox_controller.jfif'
import Camera from '../assets/Camera.jfif'
import headset from '../assets/headset.jfif'
import smart_watch from '../assets/smart_watch.jpg'
import HP_Pavilion_Laptop from '../assets/HP_Pavilion_Laptop.jpg'

export const CATEGORIES = [
  "Computer", "Camera", "Health & Beauty", "Electronic Devices", 
  "Men's Fashion", "Babies & Toys", "TV & Smart Box", 
  "Printer", "Washing", "Watches"
];

export const COLORS = ["Black", "Grey", "Silver", "Orange"];

export const BRANDS = ["Adidas", "Nike", "Puma", "Reebok", "Sony", "Fujifilm"];

export const RATINGS = [5, 4, 3, 2, 1];

export const PRODUCTS = [
  { id: 1, name: "Playstation 5", price: 500, img: play5 },
  { id: 2, name: "Windows Laptop", price: 450, img: HP_Pavilion_Laptop.jpg},
  { id: 3, name: "Playstation Controller", price: 55, img: Xbox_controller },
  { id: 4, name: "Smart Watch", price: 120, img: smart_watch },
  { id: 5, name: "Sony Headphone", price: 80, img: headset },
  { id: 6, name: "Canon Camera", price: 350, img: Camera },
];
