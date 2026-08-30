import { useState } from 'react';
import SignupSidebar from './components/signup/SignupSidebar';

type RegisterProps = {
onContinue: () => void;
};

function Register({onContinue}: RegisterProps) {
    const [formData, setFormData] = useState({
        course: '',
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

    const handleSubmit = (e: React.FormEvent <HTMLFormElement>) => {
        e.preventDefault();
        console.log('Profile Data:', formData);

        onContinue();
    };

    return (
        <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl min-h-[600px] bg-white rounded-3xl shadow-lg overflow-hidden flex">

                {/* Left side */}
                <SignupSidebar step = {3}/>
        

                {/* Right side */}
                <section className="w-full lg:w-1/2 flex items-center justify-center p-12">
                    <div className="w-full max-w-md">

                    {/* Header */}
                    <h1 className="mt-2 text-3xl font-bold text-gray-900">
                        Complete your profile
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Tell us a bit about you. This helps us match you with the right
                        community and startup.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-5 bg-white">
                        
                        {/* Academic Level + Course */}
                        <div className="grid grid-cols-2 gap-4">

                        {/* Academic Level */}
                        <div>
                            <label
                            htmlFor="level"
                            className="mb-2 block text-sm font-medium text-gray-700"
                            >
                            Academic level <span className="text-red-500">*</span>
                            </label>

                            <select
                            id="level"
                            name="level"
                            value={formData.level}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-black"
                            >
                            <option value="" disabled>
                                Select level
                            </option>
                            <option value="100 Level">100 Level</option>
                            <option value="200 Level">200 Level</option>
                            <option value="300 Level">300 Level</option>
                            <option value="400 Level">400 Level</option>
                            <option value="500 Level">500 Level</option>
                            <option value="Post Graduate">Post Graduate</option>
                            </select>
                        </div>

                        {/* Course of Study */}
                        <div>
                            <label
                            htmlFor="course"
                            className="mb-2 block text-sm font-medium text-gray-700"
                            >
                            Course of study <span className="text-red-500">*</span>
                            </label>

                            <input
                            id="course"
                            name="course"
                            type="text"
                            value={formData.course}
                            onChange={handleChange}
                            placeholder="e.g. Computer Science"
                            required
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-black"
                            />
                        </div>

                        </div>

                        {/* Skill */}
                        <div>
                        <label
                            htmlFor="skill"
                            className="mb-2 block text-sm font-medium text-gray-800"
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
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-black"
                        />
                        </div>

                        {/* Skill Level + Telegram Phone */}
                        <div className="grid grid-cols-2 gap-4">

                        {/* Skill Level */}
                        <div>
                            <label
                            htmlFor="skillLevel"
                            className="mb-2 block text-sm font-medium text-gray-700"
                            >
                            Skill level <span className="text-red-500">*</span>
                            </label>

                            <select
                            id="skillLevel"
                            name="skillLevel"
                            value={formData.skillLevel}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-black"
                            >
                            <option value="" disabled>
                                Select skill level
                            </option>

                            <option value="Beginner">
                                Beginner
                            </option>

                            <option value="Intermediate">
                                Intermediate
                            </option>

                            <option value="Advanced">
                                Advanced
                            </option>

                            <option value="Professional">
                                Professional
                            </option>
                            </select>
                        </div>

                        {/* Telegram Phone */}
                        <div>
                            <label
                            htmlFor="telegramPhone"
                            className="mb-2 block text-sm font-medium text-gray-700"
                            >
                            Telegram phone number <span className="text-red-500">*</span>
                            </label>

                            <input
                            id="telegramPhone"
                            name="telegramPhone"
                            type="tel"
                            value={formData.telegramPhone}
                            onChange={handleChange}
                            placeholder="+234 801 234 5678"
                            required
                            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-black"
                            />
                        </div>

                        </div>

                        {/* Community */}
                        <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Community <span className="text-red-500">*</span>
                        </label>

                        <div className="grid grid-cols-2 gap-3">

                            {/* Creatives */}
                            <button
                            type="button"
                            onClick={() =>
                                setFormData((prev) => ({
                                ...prev,
                                community: "Creatives",
                                }))
                            }
                            className={`rounded-xl border p-4 text-left transition ${
                                formData.community === "Creatives"
                                ? "border-black ring-1 ring-black"
                                : "border-gray-200 hover:border-gray-900"
                            }`}
                            >
                            <div className="h-3 w-3 rounded-full bg-pink-500" />

                            <h3 className="mt-3 text-sm font-semibold text-gray-900">
                                Creatives
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Writers, designers, artists
                            </p>
                            </button>

                            {/* Creators */}
                            <button
                            type="button"
                            onClick={() =>
                                setFormData((prev) => ({
                                ...prev,
                                community: "Creators",
                                }))
                            }
                            className={`rounded-xl border p-4 text-left transition ${
                                formData.community === "Creators"
                                ? "border-black ring-1 ring-black"
                                : "border-gray-200 hover:border-gray-900"
                            }`}
                            >
                            <div className="h-3 w-3 rounded-full bg-blue-600" />

                            <h3 className="mt-3 text-sm font-semibold text-gray-900">
                                Creators
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Developers & technical builders
                            </p>
                            </button>

                            {/* Executors */}
                            <button
                            type="button"
                            onClick={() =>
                                setFormData((prev) => ({
                                ...prev,
                                community: "Executors",
                                }))
                            }
                            className={`rounded-xl border p-4 text-left transition ${
                                formData.community === "Executors"
                                ? "border-black ring-1 ring-black"
                                : "border-gray-200 hover:border-gray-900"
                            }`}
                            >
                            <div className="h-3 w-3 rounded-full bg-orange-500" />

                            <h3 className="mt-3 text-sm font-semibold text-gray-900">
                                Executors
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Product & project managers
                            </p>
                            </button>

                            {/* Founders */}
                            <button
                            type="button"
                            onClick={() =>
                                setFormData((prev) => ({
                                ...prev,
                                community: "Founders",
                                }))
                            }
                            className={`rounded-xl border p-4 text-left transition ${
                                formData.community === "Founders"
                                ? "border-black ring-1 ring-black"
                                : "border-gray-200 hover:border-gray-900"
                            }`}
                            >
                            <div className="h-3 w-3 rounded-full bg-purple-600" />

                            <h3 className="mt-3 text-sm font-semibold text-gray-900">
                                Founders
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Startup owners at HSL
                            </p>
                            </button>

                        </div>
                        </div>

                        {/* Description */}
                        <div>
                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Description <span className="text-red-500">*</span>
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows={3}
                            placeholder="Tell us about your skills & past experience — e.g. 2 years designing UI for student startups, familiar with Figma and basic HTML/CSS..."
                            className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-black"
                        />
                        </div>

                        {/* Portfolio */}
                        <div>
                        <label
                            htmlFor="portfolio"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Portfolio URL{" "}
                            <span className="text-gray-400">(optional)</span>
                        </label>

                        <input
                            id="portfolio"
                            name="portfolio"
                            type="url"
                            value={formData.portfolio}
                            onChange={handleChange}
                            placeholder="https://your-portfolio.com"
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-black"
                        />
                        </div>

                        {/* Telegram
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
                        </div> */}

                        {/* Continue */}
                        <button
                        type="submit"
                        className="w-full rounded-full bg-black py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                        >
                        Continue
                        </button>

                        <p className="text-center text-xs text-gray-1000">
                        ...Where Ideas Come To Life.
                        </p>

                    </form>
                    </div>
                </section>
            
            </div>
        </main>
    );
}

export default Register;