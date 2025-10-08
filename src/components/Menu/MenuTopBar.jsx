import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';

export default function MenuTopBar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    const menuItems = [
        {
            label: "Actualités",
            href: "/actus"
        },
        {
            label: "Data visualisation",
            href: "https://dataviz.instat.mg",
            external: true
        },
        {
            label: "Services",
            dropdown: [
                {
                    label: "Questionnaire de satisfaction",
                    href: "/satisfaction.create"
                },
                {
                    label: "Demande des données",
                    href: "/demande.create"
                },
                {
                    label: "Recrutement et Appel d'offre",
                    href: "/recrutement"
                }
            ]
        },
        {
            label: "Liens utiles",
            href: "/menu.links"
        },
        {
            label: "Contact",
            href: "/contact"
        }
    ];

    const toggleDropdown = (label) => {
        setActiveDropdown(activeDropdown === label ? null : label);
    };

    const handleLinkClick = (item) => {
        if (item.external && item.href) {
            window.open(item.href, '_blank', 'noopener,noreferrer');
        }
        setIsOpen(false);
        setActiveDropdown(null);
    };

    // Fermer le menu quand on clique à l'extérieur
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.menu-top-bar')) {
                setIsOpen(false);
                setActiveDropdown(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="bg-gray-800 w-full menu-top-bar">
            {/* Desktop Menu */}
            <div className="hidden md:flex p-2 text-sm justify-end items-center max-w-7xl mx-auto">
                {menuItems.map((item, index) => (
                    <div key={index} className="relative group">
                        {item.dropdown ? (
                            <button
                                onClick={() => toggleDropdown(item.label)}
                                className="text-white px-3 py-1 hover:bg-white mx-1 hover:text-gray-800 rounded-full transition-all duration-300 ease-in-out flex items-center space-x-1"
                            >
                                <span>{item.label}</span>
                                <motion.span
                                    animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <ChevronDown size={14} />
                                </motion.span>
                            </button>
                        ) : (
                            <a
                                href={item.href}
                                target={item.external ? "_blank" : "_self"}
                                rel={item.external ? "noopener noreferrer" : ""}
                                className="text-white px-3 py-1 hover:bg-white mx-1 hover:text-gray-800 rounded-full transition-all duration-300 ease-in-out block"
                            >
                                {item.label}
                            </a>
                        )}

                        {/* Dropdown Desktop */}
                        {item.dropdown && (
                            <div className="absolute top-full right-0 mt-1 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[200]">
                                <div className="bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                                    {item.dropdown.map((dropdownItem, dropdownIndex) => (
                                        <a
                                            key={dropdownIndex}
                                            href={dropdownItem.href}
                                            className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
                                        >
                                            {dropdownItem.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
                {/* Mobile Menu Header */}
                <div className="flex justify-between items-center p-3">
                    <span className="text-white text-sm font-medium">Menu rapide</span>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-1 text-white hover:bg-gray-700 rounded transition-colors duration-200"
                    >
                        <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {isOpen ? <X size={20} /> : <ChevronDown size={20} />}
                        </motion.div>
                    </button>
                </div>

                {/* Mobile Menu Content */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden bg-gray-700"
                        >
                            <div className="py-2 space-y-1">
                                {menuItems.map((item, index) => (
                                    <div key={index}>
                                        {item.dropdown ? (
                                            <div className="border-b border-gray-600 last:border-b-0">
                                                <button
                                                    onClick={() => toggleDropdown(item.label)}
                                                    className="w-full flex justify-between items-center px-4 py-3 text-white hover:bg-gray-600 transition-colors duration-200"
                                                >
                                                    <span>{item.label}</span>
                                                    <motion.span
                                                        animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                                                        transition={{ duration: 0.2 }}
                                                    >
                                                        <ChevronDown size={16} />
                                                    </motion.span>
                                                </button>
                                                
                                                <AnimatePresence>
                                                    {activeDropdown === item.label && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: "auto" }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            transition={{ duration: 0.2 }}
                                                            className="overflow-hidden bg-gray-600"
                                                        >
                                                            <div className="py-2 space-y-1">
                                                                {item.dropdown.map((dropdownItem, dropdownIndex) => (
                                                                    <a
                                                                        key={dropdownIndex}
                                                                        href={dropdownItem.href}
                                                                        onClick={() => handleLinkClick(dropdownItem)}
                                                                        className="block px-8 py-2 text-gray-200 hover:text-white hover:bg-gray-500 transition-colors duration-200"
                                                                    >
                                                                        {dropdownItem.label}
                                                                    </a>
                                                                ))}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        ) : (
                                            <a
                                                href={item.href}
                                                target={item.external ? "_blank" : "_self"}
                                                rel={item.external ? "noopener noreferrer" : ""}
                                                onClick={() => handleLinkClick(item)}
                                                className="block px-4 py-3 text-white hover:bg-gray-600 border-b border-gray-600 last:border-b-0 transition-colors duration-200"
                                            >
                                                {item.label}
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}