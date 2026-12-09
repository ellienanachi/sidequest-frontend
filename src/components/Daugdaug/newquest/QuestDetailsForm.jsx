import { FIELD, LABEL } from "./questFormStyles"

const PLACES = ['CCS Building', 'Library', 'Gym', 'Canteen', 'SSG Office', 'Online'];

function QuestDetailsForm({ form, categories, onChange }){
    return (
        <>
            <section className="flex flex-col gap-4 rounded-[17px] bg-[#7f8c6a] p-6">
                <h2 className="font-display text-[28px] text-[#1e3b2f]">Quest details</h2>

                <label className={LABEL}>
                    Title
                    <input
                    value={form.title}
                    onChange={(e) => onChange('title', e.target.value)}
                    maxLength={100}
                    placeholder="e.g. Tutor for Data Structures"
                    required
                    className={FIELD}
                    />
                </label>

                <label className={LABEL}>
                    Description
                    <textarea
                    value={form.description}
                    onChange={(e) => onChange('description', e.target.value)}
                    rows={4}
                    placeholder="What needs doing, and anything the adventurer should know."
                    className={FIELD + ' resize-y'}
                    />
                </label>

                <label className={LABEL}>
                    Category
                    <select value={form.categoryId} onChange={(e) => onChange('categoryId', e.target.value)} required className={FIELD}>
                    <option value="">Choose a category</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                        {category.name}
                        </option>
                    ))}
                    </select>
                    <span className="text-sm">{categories.map((c) => c.name).join(' · ')}</span>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                    <label className={LABEL}>
                    Location
                    <input
                        value={form.location}
                        onChange={(e) => onChange('location', e.target.value)}
                        list="quest-places"
                        placeholder="Anywhere"
                        className={FIELD}
                    />
                    <datalist id="quest-places">
                        {PLACES.map((place) => (
                        <option key={place} value={place} />
                        ))}
                    </datalist>
                    </label>
                    <label className={LABEL}>
                    Deadline · date and time
                    <input
                        type="datetime-local"
                        value={form.deadline}
                        onChange={(e) => onChange('deadline', e.target.value)}
                        required
                        className={FIELD}
                    />
                    </label>
                </div>
            </section>
        </>
    )
}

export default QuestDetailsForm;