import { Briefcase, Home, User, ShoppingCart, ScanHeart } from "lucide-react";
export const categories = [
  { id: 1, label: "Work", color: "#f6d0ff", icon: Briefcase },
  { id: 2, label: "Home", color: "#b9e6ff", icon: Home },
  { id: 3, label: "Personal", color: "#c7d2ff", icon: User },
  { id: 4, label: "Shopping", color: "#d9fa99", icon: ShoppingCart },
  { id: 5, label: "Health", color: "#97f6e5", icon: ScanHeart },
];

export type Category = "Work" | "Home" | "Personal" | "Shopping" | "Health" | "All"