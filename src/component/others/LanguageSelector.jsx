import { useEffect, useState } from "react";
import { FaAngleDown, FaGlobe } from "react-icons/fa6";

const LanguageSelector = () => {
    const [language, setLanguage] = useState(
        localStorage.getItem("language") || "en"
    );

    useEffect(() => {
        const applyLanguage = () => {
            const googleSelect = document.querySelector(".goog-te-combo");

            if (!googleSelect) {
                return false;
            }

            const savedLanguage =
                localStorage.getItem("language") || "en";

            googleSelect.value = savedLanguage;

            googleSelect.dispatchEvent(
                new Event("change", {
                    bubbles: true,
                })
            );

            return true;
        };

        const timer = setInterval(() => {
            if (applyLanguage()) {
                clearInterval(timer);
            }
        }, 300);

        return () => clearInterval(timer);
    }, []);

    const changeLanguage = (value) => {
        setLanguage(value);
        localStorage.setItem("language", value);

        const googleSelect = document.querySelector(".goog-te-combo");

        if (!googleSelect) {
            window.location.reload();
            return;
        }

        googleSelect.value = value;

        googleSelect.dispatchEvent(
            new Event("change", {
                bubbles: true,
            })
        );

        setTimeout(() => {
            window.location.reload();
        }, 500);
    };

    return (
        <div className="relative flex items-center gap-2 rounded-lg border border-[#EDE0CF] bg-white px-3 py-2 transition-all duration-300 hover:border-[#D6B56D]">
            <FaGlobe className="text-base text-[#8D153A]" />

            <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="cursor-pointer appearance-none bg-transparent pr-5 text-sm font-semibold text-[#4B4141] outline-none"
            >
                <option value="en">English</option>
                <option value="si">සිංහල</option>
                <option value="ta">தமிழ்</option>
            </select>

            <span className="pointer-events-none absolute right-3 text-xs text-[#8D153A]">
                ▼
            </span>
        </div>
    );
};

export default LanguageSelector;