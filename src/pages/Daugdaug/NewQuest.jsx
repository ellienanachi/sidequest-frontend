// New Quest page (static): for noww.

import { SAMPLE_CATEGORIES, SAMPLE_FORM } from '../../data/Daugdaug/postQuest.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import QuestDetailsForm from '../../components/Daugdaug/newquest/QuestDetailsForm.jsx'
import RewardPanel from '../../components/Daugdaug/newquest/RewardPanel.jsx'

// Plaeholder for handlers
const nothing = () => {}

function NewQuest() {
  return (
    <>
        <div className="flex flex-col gap-4">
        <SearchBar />
        <div>
            <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">Post a New Quest</h1>
            <p className="text-lg">An admin reviews new quests before they appear on the Quest Board.</p>
        </div>

        <form className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
            <QuestDetailsForm form={SAMPLE_FORM} categories={SAMPLE_CATEGORIES} onChange={nothing} />
            <RewardPanel form={SAMPLE_FORM} onChange={nothing} energy={8} editing={false} busy={false} onCancel={nothing} />
        </form>
        </div>
    </>
  )
}

export default NewQuest;