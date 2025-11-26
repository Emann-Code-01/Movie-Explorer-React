import TabButton from "./reusables/TabButton.tsx";

export default function TabButtons({ selectedTab, onTabSelect }) {
    return (
        <menu className="flex items-center justify-center gap-2.5 flex-wrap mt-4 transition-all">
            <TabButton isSelected={selectedTab === "all"} onSelect={() => onTabSelect("all")}>All</TabButton>
            <TabButton isSelected={selectedTab === "nature"} onSelect={() => onTabSelect("nature")}>Nature</TabButton>
            <TabButton isSelected={selectedTab === "architecture"} onSelect={() => onTabSelect("architecture")}>Architecture</TabButton>
            <TabButton isSelected={selectedTab === "travels"} onSelect={() => onTabSelect("travels")}>Travels</TabButton>
            <TabButton isSelected={selectedTab === "animals"} onSelect={() => onTabSelect("animals")}>Animals</TabButton>
            <TabButton isSelected={selectedTab === "abstract"} onSelect={() => onTabSelect("abstract")}>Abstracts</TabButton>
            <TabButton isSelected={selectedTab === "techcoding"} onSelect={() => onTabSelect("techcoding")}>Tech-Coding</TabButton>
        </menu>
    );
}
