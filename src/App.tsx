import { useState } from "react";
import Hero from "./components/Hero.tsx";
import SearchBar from "./components/SearchBar.tsx";
import { GALLERY_DATA } from "./GalleryData.ts";
import TabButtons from "./components/TabButtons.tsx";
import GalleryCard from "./components/GalleryCard.tsx";

function App() {
  const [selectedTab, setSelectedTab] = useState("all");

  function handleSelect(selectedCategory) {
    setSelectedTab(selectedCategory);
  }

  const filteredGallery =
    selectedTab === "all"
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === selectedTab);

  return (
    <div id="container">
      <Hero />
      <main id="container">
        <section>
          <TabButtons selectedTab={selectedTab} onTabSelect={handleSelect} />
        </section>

        <SearchBar />

        <GalleryCard items={filteredGallery} />
      </main>
    </div>
  );
}

export default App;
