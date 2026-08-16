import { useState } from 'react';

function Register() {
    const [formData, setFormData] = useState({
        name: '',
        level: '',
        skill: '',
        skillLevel: '',
        community: '',
        description: '',
        portfolio: '',
        telegramPhone: '',
    });

    const handleChange = (e: React.ChangeEvent <HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Profile Data:', formData);
    };

    return (
        <main 
        className="min-h-screen bg-cover bg-center bg-fixed px-4 py-10"
        style={{ backgroundImage: "url('/hsl-background.jpg')" }} 
        >
            {/* Dark Overlay*/}
            <div className="min-h-screen bg-black/200 backdrop-blur-sm px-8 py-8">
            
                <div className="mx-auto w-full max-w-2xl rounded-3xl border border-red-500 bg-black/80 p-6 shadow-2xl">

                    {/* Logo */}
                    <div className="flex justify-center">
                        <img src="/hsl-background.jpg" alt="HSL Logo" className="h-20 w-20 rounded-full bg-white object-cover" />
                    </div>

                    {/* Header*/}
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-bold text-white">We want to know you</h1>
                        <p className="mt-2 text-sm text-gray-400">Complete your profile to get onboard!</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        
                        {/* Name*/}
                        <div>
                            <label 
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium text-white"
                            >
                                Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. John Doe"
                                required
                                className="w-full rounded-lg border border-gray-700 bg-[#17171c] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-red-500"
                            />
                        </div>

                        {/* Level */}
                        <div>
                        <label
                            htmlFor="level"
                            className="mb-2 block text-sm font-medium text-white"
                        >
                            Level <span className="text-red-500">*</span>
                        </label>

                        <select
                            id="level"
                            name="level"
                            value={formData.level}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-gray-700 bg-[#17171c] px-4 py-3 text-sm text-white outline-none transition focus:border-red-500"
                        >
                            <option value="" disabled>
                            Select your level
                            </option>
                            <option value="100 Level">100 Level</option>
                            <option value="200 Level">200 Level</option>
                            <option value="300 Level">300 Level</option>
                            <option value="400 Level">400 Level</option>
                            <option value="500 Level">500 Level</option>
                        </select>
                        </div>

                        {/* Skill */}
                        <div>
                        <label
                            htmlFor="skill"
                            className="mb-2 block text-sm font-medium text-white"
                        >
                            Skill <span className="text-red-500">*</span>
                        </label>

                        <input
                            id="skill"
                            name="skill"
                            type="text"
                            value={formData.skill}
                            onChange={handleChange}
                            placeholder="e.g. Photography, Frontend Development, etc."
                            required
                            className="w-full rounded-lg border border-gray-700 bg-[#17171c] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-red-500"
                        />
                        </div>

                        {/* Skill Level */}
                        <div>
                        <label
                            htmlFor="skillLevel"
                            className="mb-2 block text-sm font-medium text-white"
                        >
                            Skill Level <span className="text-red-500">*</span>
                        </label>

                        <select
                            id="skillLevel"
                            name="skillLevel"
                            value={formData.skillLevel}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-gray-700 bg-[#17171c] px-4 py-3 text-sm text-white outline-none transition focus:border-red-500"
                        >
                            <option value="" disabled>
                            Select your skill level
                            </option>
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                            <option value="Professional">Professional</option>
                        </select>
                        </div>

                        {/* Community */}
                        <div>
                        <label
                            htmlFor="community"
                            className="mb-2 block text-sm font-medium text-white"
                        >
                            Community <span className="text-red-500">*</span>
                        </label>

                        <select
                            id="community"
                            name="community"
                            value={formData.community}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-gray-700 bg-[#17171c] px-4 py-3 text-sm text-white outline-none transition focus:border-red-500"
                        >
                            <option value="" disabled>
                            Select your community
                            </option>
                            <option value="Creators">Creators</option>
                            <option value="Executors">Executors</option>
                            <option value="Creatives">Creatives</option>
                            <option value="Founders">Founders</option>
                        </select>
                        </div>

                        {/* Description */}
                        <div>
                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-medium text-white"
                        >
                            Description <span className="text-red-500">*</span>
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows={6}
                            placeholder="Tell us about yourself, your interests, experience, goals, etc."
                            className="w-full resize-none rounded-lg border border-gray-700 bg-[#17171c] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-red-500"
                        />
                        </div>

                        {/* Portfolio */}
                        <div>
                        <label
                            htmlFor="portfolio"
                            className="mb-2 block text-sm font-medium text-white"
                        >
                            Portfolio URL{" "}
                            <span className="text-gray-500">(Optional)</span>
                        </label>

                        <input
                            id="portfolio"
                            name="portfolio"
                            type="url"
                            value={formData.portfolio}
                            onChange={handleChange}
                            placeholder="https://yourportfolio.com"
                            className="w-full rounded-lg border border-gray-700 bg-[#17171c] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-red-500"
                        />
                        </div>

                        {/* Telegram */}
                        <div>
                        <label
                            htmlFor="telegramPhone"
                            className="mb-2 block text-sm font-medium text-white"
                        >
                            Telegram Phone <span className="text-red-500">*</span>
                        </label>

                        <input
                            id="telegramPhone"
                            name="telegramPhone"
                            type="tel"
                            value={formData.telegramPhone}
                            onChange={handleChange}
                            placeholder="e.g. +234 701 234 5678"
                            required
                            className="w-full rounded-lg border border-gray-700 bg-[#17171c] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-red-500"
                        />
                        </div>

                        {/* Continue */}
                        <button
                        type="submit"
                        className="mt-3 w-full rounded-lg bg-gradient-to-r from-red-500 to-pink-600 py-3.5 text-sm font-semibold text-white transition hover:from-red-600 hover:to-pink-700"
                        >
                        Continue
                        </button>

                        <p className="text-center text-xs text-gray-500">
                        ...Where Ideas Come To Life.
                        </p>

                    </form>
                </div>
            </div>
        </main>
    );
}

export default Register;